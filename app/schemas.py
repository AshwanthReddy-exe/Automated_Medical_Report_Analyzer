# Response schema for fine-tuned Medical Llama 3.2 3B LoRA model

from enum import Enum
from pydantic import BaseModel


# --- Enums ---

class OverallStatus(str, Enum):
    ALL_PARAMETERS_NORMAL = "ALL_PARAMETERS_NORMAL"
    SOME_ABNORMALITIES_FOUND = "SOME_ABNORMALITIES_FOUND"
    CONSULT_DOCTOR_RECOMMENDED = "CONSULT_DOCTOR_RECOMMENDED"


class AbnormalStatus(str, Enum):
    LOW = "Low"
    HIGH = "High"
    ABNORMAL = "Abnormal"


class Confidence(str, Enum):
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"


# --- Models ---

class ReportMetadata(BaseModel):
    report_type: str            # free-form: "CBC", "Lipid Profile", "ECG", etc.
    lab_name: str | None
    report_date: str | None


class AbnormalFinding(BaseModel):
    parameter: str
    value: str
    reference_range: str
    status: AbnormalStatus
    explanation: str
    possible_causes: list[str]  # educational possibilities, NOT diagnoses


# This is the schema the fine-tuned model must produce.
# `status` and `disclaimer` are added by the endpoint, not by the model.
class ModelAnalysisResult(BaseModel):
    report_metadata: ReportMetadata
    overall_status: OverallStatus
    summary: str
    normal_findings: list[str]
    abnormal_findings: list[AbnormalFinding]
    dos: list[str]
    donts: list[str]
    food_recommendations: list[str]
    questions_for_doctor: list[str]
    confidence: Confidence


# Full API response returned to the user.
class AnalysisResponse(BaseModel):
    status: str
    report_metadata: ReportMetadata
    overall_status: OverallStatus
    summary: str
    normal_findings: list[str]
    abnormal_findings: list[AbnormalFinding]
    dos: list[str]
    donts: list[str]
    food_recommendations: list[str]
    questions_for_doctor: list[str]
    confidence: Confidence
    disclaimer: str


class ErrorResponse(BaseModel):
    status: str
    message: str
