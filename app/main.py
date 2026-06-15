import os
import logging
from pathlib import Path

from fastapi import FastAPI, File, UploadFile, HTTPException
from google.genai.errors import ServerError

from app.schemas import AnalysisResponse, ErrorResponse
from app.gemini_service import analyze_report

# Configure logging so gemini_service debug output is visible
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

UPLOAD_DIR = Path(__file__).parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

DISCLAIMER = (
    "This analysis is for informational and educational purposes only. "
    "It is not a medical diagnosis or a substitute for professional medical advice. "
    "Please consult a qualified healthcare provider for any health concerns."
)

app = FastAPI(
    title="Automated Medical Report Analyzer",
    description="Upload a medical report PDF and receive a patient-friendly explanation.",
    version="1.0.0",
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

        # Analyze with Gemini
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
    except ServerError as e:
        logger.error("Gemini API error: %s", e)
        raise HTTPException(
            status_code=503,
            detail="The AI model is temporarily unavailable. Please try again in a few seconds.",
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

