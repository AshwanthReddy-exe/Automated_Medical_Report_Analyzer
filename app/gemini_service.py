import logging
import time
from google import genai
from google.genai import types
from google.genai.errors import ServerError, ClientError

from app.config import GEMINI_API_KEY, MODEL_NAME
from app.schemas import GeminiAnalysisResult
from app.prompt import SYSTEM_INSTRUCTION

logger = logging.getLogger(__name__)

client = genai.Client(api_key=GEMINI_API_KEY)

MAX_RETRIES = 3
RETRY_DELAY = 2  # seconds, doubles each retry


async def analyze_report(file_path: str) -> GeminiAnalysisResult:
    """Send a PDF to Gemini and return the structured analysis."""

    # Upload the file to Gemini's File API
    uploaded_file = client.files.upload(file=file_path)
    logger.info("File uploaded to Gemini: %s", uploaded_file.name)

    # Retry on transient errors (503, 429)
    last_error = None
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=[uploaded_file, "Analyze this medical report."],
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_INSTRUCTION,
                    response_mime_type="application/json",
                    response_schema=GeminiAnalysisResult,
                ),
            )
            break  # success
        except ServerError as e:
            last_error = e
            if attempt < MAX_RETRIES:
                delay = RETRY_DELAY * (2 ** (attempt - 1))
                logger.warning(
                    "Gemini returned %s (attempt %d/%d). Retrying in %ds...",
                    e, attempt, MAX_RETRIES, delay,
                )
                time.sleep(delay)
            else:
                logger.error("Gemini failed after %d attempts: %s", MAX_RETRIES, e)
                raise
    else:
        raise last_error

    # Log raw response for debugging
    raw_text = response.text
    logger.info("Raw Gemini response:\n%s", raw_text)

    # Parse into Pydantic model
    result = GeminiAnalysisResult.model_validate_json(raw_text)
    return result
