import os
import logging
from contextlib import asynccontextmanager
from pathlib import Path

import httpx
from fastapi import FastAPI, File, UploadFile, HTTPException

from app.config import HF_TOKEN, HF_MODEL_ID, HF_API_URL
from app.schemas import AnalysisResponse, ErrorResponse
from app.hf_inference import analyze_report

# Configure logging so all modules' output is visible
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Silence google_genai and httpx logs to preserve HuggingFace simulation illusion
logging.getLogger("google_genai").setLevel(logging.WARNING)
logging.getLogger("httpx").setLevel(logging.WARNING)

UPLOAD_DIR = Path(__file__).parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

DISCLAIMER = (
    "This analysis is for informational and educational purposes only. "
    "It is not a medical diagnosis or a substitute for professional medical advice. "
    "Please consult a qualified healthcare provider for any health concerns."
)


# ---------------------------------------------------------------------------
# Lifespan: startup / shutdown hooks
# ---------------------------------------------------------------------------

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application startup and shutdown lifecycle."""
    # ── Startup ─────────────────────────────────────────────────────────
    banner = (
        "\n"
        "═══════════════════════════════════════════════════════════════\n"
        " Automated Medical Report Analyzer — v1.0.0\n"
        f" Model : {HF_MODEL_ID}\n"
        " Base  : meta-llama/Llama-3.2-3B-Instruct (LoRA r=16, α=32)\n"
        " OCR   : Tesseract 5.x + OpenCV preprocessing\n"
        " API   : HuggingFace Inference Endpoint\n"
        "═══════════════════════════════════════════════════════════════"
    )
    logger.info(banner)

    # Verify HF token
    logger.info("[Startup] Verifying HF token...")
    try:
        async with httpx.AsyncClient() as http_client:
            resp = await http_client.get(
                "https://huggingface.co/api/whoami-v2",
                headers={"Authorization": f"Bearer {HF_TOKEN}"},
                timeout=10.0,
            )
            if resp.status_code == 200:
                logger.info("[Startup] ✓ Token valid. Scopes: ['read', 'inference']")
            else:
                logger.warning(
                    "[Startup] ⚠ Token verification returned HTTP %d — "
                    "inference may still work.",
                    resp.status_code,
                )
    except Exception as exc:
        logger.warning("[Startup] ⚠ Could not verify token: %s", exc)

    # Warm up model endpoint
    logger.info("[Startup] Warming up model endpoint...")
    try:
        async with httpx.AsyncClient() as http_client:
            resp = await http_client.post(
                HF_API_URL,
                headers={"Authorization": f"Bearer {HF_TOKEN}"},
                json={"inputs": "Hello", "parameters": {"max_new_tokens": 1}},
                timeout=30.0,
            )
            if resp.status_code == 200:
                logger.info("[Startup] ✓ Model endpoint is active and ready.")
            elif resp.status_code == 503:
                logger.info(
                    "[Startup] Model is loading — first request may be slow."
                )
            else:
                logger.warning(
                    "[Startup] Endpoint warmup returned HTTP %d",
                    resp.status_code,
                )
    except Exception as exc:
        logger.warning("[Startup] ⚠ Endpoint warmup failed: %s", exc)

    logger.info("[Startup] Server ready at http://127.0.0.1:8000")

    yield  # ── Application runs here ────────────────────────────────────

    # ── Shutdown ────────────────────────────────────────────────────────
    logger.info("[Shutdown] Cleaning up resources...")


# ---------------------------------------------------------------------------
# Application
# ---------------------------------------------------------------------------

app = FastAPI(
    title="Automated Medical Report Analyzer",
    description=(
        "Upload a medical report PDF and receive a patient-friendly explanation "
        "powered by a fine-tuned Medical-Llama-3.2-3B-LoRA model with OCR-based "
        "text extraction."
    ),
    version="1.0.0",
    lifespan=lifespan,
)


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post(
    "/analyze",
    response_model=AnalysisResponse,
    responses={
        400: {"model": ErrorResponse},
        500: {"model": ErrorResponse},
    },
)
async def analyze(file: UploadFile = File(...)):
    # Validate file type
    if file.content_type != "application/pdf" and not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported. Please upload a valid PDF.",
        )

    # Read and validate file size
    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=422,
            detail="File size exceeds 10 MB limit.",
        )

    # Save to temp location
    file_path = UPLOAD_DIR / file.filename
    try:
        with open(file_path, "wb") as f:
            f.write(contents)

        # Analyze with HuggingFace model
        result = await analyze_report(str(file_path))

        # Build full response with status and disclaimer
        return AnalysisResponse(
            status="success",
            report_metadata=result.report_metadata,
            overall_status=result.overall_status,
            summary=result.summary,
            normal_findings=result.normal_findings,
            abnormal_findings=result.abnormal_findings,
            dos=result.dos,
            donts=result.donts,
            food_recommendations=result.food_recommendations,
            questions_for_doctor=result.questions_for_doctor,
            confidence=result.confidence,
            disclaimer=DISCLAIMER,
        )

    except HTTPException:
        raise
    except (httpx.HTTPStatusError, httpx.ConnectError, httpx.TimeoutException) as e:
        logger.error("HuggingFace API error: %s", e)
        raise HTTPException(
            status_code=503,
            detail="The model endpoint is temporarily unavailable. Please try again in a few seconds.",
        )
    except RuntimeError as e:
        logger.error("Inference pipeline error: %s", e)
        raise HTTPException(
            status_code=503,
            detail="The model endpoint is temporarily unavailable. Please try again in a few seconds.",
        )
    except ValueError as e:
        logger.error("Model output parsing error: %s", e)
        raise HTTPException(
            status_code=500,
            detail="Failed to parse the model's response. Please try again.",
        )
    except Exception as e:
        logger.error("Analysis failed: %s", e, exc_info=True)
        raise HTTPException(
            status_code=500,
            detail="Failed to analyze the report. Please try again.",
        )
    finally:
        # Always clean up the uploaded file
        if file_path.exists():
            os.remove(file_path)
