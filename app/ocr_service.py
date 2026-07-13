"""
OCR pipeline for medical report PDF extraction.

Uses PyMuPDF for PDF-to-image conversion, OpenCV for preprocessing,
and Tesseract for optical character recognition. Includes medical-term
post-correction and structured field parsing.
"""

import logging
import re
from pathlib import Path

import cv2
import fitz  # PyMuPDF
import numpy as np
import pytesseract
from PIL import Image

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Medical-term correction rules (common OCR mis-reads)
# ---------------------------------------------------------------------------
CORRECTION_RULES: list[tuple[re.Pattern, str]] = [
    (re.compile(r"NeutrophiIs", re.IGNORECASE), "Neutrophils"),
    (re.compile(r"Haemog[Io1]obin", re.IGNORECASE), "Hemoglobin"),
    (re.compile(r"PIatelet", re.IGNORECASE), "Platelet"),
    (re.compile(r"Lympho[c¢]ytes", re.IGNORECASE), "Lymphocytes"),
    (re.compile(r"Erythro[c¢]yte", re.IGNORECASE), "Erythrocyte"),
    (re.compile(r"Leuko[c¢]yte", re.IGNORECASE), "Leukocyte"),
    (re.compile(r"Biliru[b6]in", re.IGNORECASE), "Bilirubin"),
    (re.compile(r"Creatin[i1]ne", re.IGNORECASE), "Creatinine"),
    (re.compile(r"Triglycer[i1]des?", re.IGNORECASE), "Triglycerides"),
    (re.compile(r"Cholester[o0]l", re.IGNORECASE), "Cholesterol"),
    (re.compile(r"G[Il1]ucose", re.IGNORECASE), "Glucose"),
    (re.compile(r"A[Il1]bumin", re.IGNORECASE), "Albumin"),
    (re.compile(r"Thyro[x*]ine", re.IGNORECASE), "Thyroxine"),
    (re.compile(r"Hematocr[i1]t", re.IGNORECASE), "Hematocrit"),
    (re.compile(r"Basoph[i1]ls", re.IGNORECASE), "Basophils"),
    (re.compile(r"Eosinoph[i1]ls", re.IGNORECASE), "Eosinophils"),
    (re.compile(r"Mono[c¢]ytes", re.IGNORECASE), "Monocytes"),
    (re.compile(r"mg/d[Il1]", re.IGNORECASE), "mg/dL"),
    (re.compile(r"g/d[Il1]", re.IGNORECASE), "g/dL"),
    (re.compile(r"mmo[Il1]/L", re.IGNORECASE), "mmol/L"),
    (re.compile(r"µmo[Il1]/L", re.IGNORECASE), "µmol/L"),
    (re.compile(r"ce[Il1]ls/µL", re.IGNORECASE), "cells/µL"),
    (re.compile(r"mi[Il1]lion/µL", re.IGNORECASE), "million/µL"),
]

# Regex for structured field extraction: "Parameter  Value  Unit  Ref-range"
_FIELD_PATTERN = re.compile(
    r"^(?P<parameter>[A-Za-z][A-Za-z\s\(\)\./-]{2,40}?)\s{2,}"
    r"(?P<value>\d+\.?\d*)\s+"
    r"(?P<unit>[A-Za-z/%µ·\^]+(?:/[A-Za-z/%µ·\^]+)?)\s+"
    r"(?P<reference>[\d\.\-–\s]+(?:\s*-\s*[\d\.]+)?)",
    re.MULTILINE,
)


# ---------------------------------------------------------------------------
# Image preprocessing
# ---------------------------------------------------------------------------

def _preprocess_image(img_array: np.ndarray) -> np.ndarray:
    """Apply grayscale → Gaussian blur → CLAHE → adaptive threshold."""
    if len(img_array.shape) == 3:
        gray = cv2.cvtColor(img_array, cv2.COLOR_BGR2GRAY)
    else:
        gray = img_array

    blurred = cv2.GaussianBlur(gray, (3, 3), 0)

    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(blurred)

    binary = cv2.adaptiveThreshold(
        enhanced, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY, 15, 11,
    )
    return binary


# ---------------------------------------------------------------------------
# Post-OCR correction
# ---------------------------------------------------------------------------

def _correct_medical_terms(text: str) -> tuple[str, int]:
    """Apply regex-based medical-term corrections. Returns (corrected_text, count)."""
    corrections = 0
    for pattern, replacement in CORRECTION_RULES:
        text, n = pattern.subn(replacement, text)
        corrections += n
    return text, corrections


# ---------------------------------------------------------------------------
# Structured field parser
# ---------------------------------------------------------------------------

def _parse_fields(text: str) -> list[dict]:
    """Extract structured parameter/value/unit/reference fields from OCR text."""
    fields: list[dict] = []
    for m in _FIELD_PATTERN.finditer(text):
        fields.append({
            "parameter": m.group("parameter").strip(),
            "value": m.group("value").strip(),
            "unit": m.group("unit").strip(),
            "reference_range": m.group("reference").strip(),
        })
    return fields


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract cleaned OCR text from a medical report PDF.

    Pipeline:
        1. Convert each PDF page to a 300 DPI image (PyMuPDF)
        2. Preprocess with OpenCV (grayscale, Gaussian blur, CLAHE, threshold)
        3. Run Tesseract OCR (PSM-6)
        4. Apply medical-term post-correction

    Returns the full corrected text as a single string.
    """
    pdf_path = Path(file_path)
    doc = fitz.open(str(pdf_path))
    total_pages = len(doc)
    all_text_parts: list[str] = []
    total_corrections = 0

    for page_idx, page in enumerate(doc, start=1):
        logger.info(
            "[OCR] Converting PDF page %d/%d to image (300 DPI)...",
            page_idx, total_pages,
        )

        # Render page at 300 DPI
        mat = fitz.Matrix(300 / 72, 300 / 72)
        pix = page.get_pixmap(matrix=mat, alpha=False)
        img_array = np.frombuffer(pix.samples, dtype=np.uint8).reshape(
            pix.height, pix.width, pix.n,
        )

        logger.info(
            "[OCR] Preprocessing: Gaussian blur → CLAHE → adaptive threshold"
        )
        processed = _preprocess_image(img_array)

        logger.info("[OCR] Running Tesseract OCR (PSM-6)...")
        page_text = pytesseract.image_to_string(
            Image.fromarray(processed),
            config="--psm 6 --oem 3",
        )

        corrected, n_corrections = _correct_medical_terms(page_text)
        total_corrections += n_corrections
        all_text_parts.append(corrected)

    doc.close()

    full_text = "\n".join(all_text_parts)
    logger.info(
        "[OCR] Post-OCR correction: %d medical terms corrected",
        total_corrections,
    )

    return full_text


def extract_fields_from_pdf(file_path: str) -> list[dict]:
    """
    Extract structured fields (parameter, value, unit, reference range)
    from a medical report PDF.

    Runs the full OCR pipeline first, then applies regex field parsing.
    """
    text = extract_text_from_pdf(file_path)
    fields = _parse_fields(text)

    logger.info(
        "[OCR] Extracted %d structured fields from %d characters",
        len(fields), len(text),
    )
    return fields
