// Enums that match the Python backend
export enum OverallStatus {
  ALL_PARAMETERS_NORMAL = "ALL_PARAMETERS_NORMAL",
  SOME_ABNORMALITIES_FOUND = "SOME_ABNORMALITIES_FOUND",
  CONSULT_DOCTOR_RECOMMENDED = "CONSULT_DOCTOR_RECOMMENDED"
}

export enum AbnormalStatus {
  LOW = "Low",
  HIGH = "High",
  ABNORMAL = "Abnormal"
}

export enum Confidence {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW"
}

// Interfaces
export interface ReportMetadata {
  report_type: string
  lab_name: string | null
  report_date: string | null
}

export interface AbnormalFinding {
  parameter: string
  value: string
  reference_range: string
  status: AbnormalStatus
  explanation: string
  possible_causes: string[]
}

export interface AnalysisResponse {
  status: string
  report_metadata: ReportMetadata
  overall_status: OverallStatus
  summary: string
  normal_findings: string[]
  abnormal_findings: AbnormalFinding[]
  dos: string[]
  donts: string[]
  food_recommendations: string[]
  questions_for_doctor: string[]
  confidence: Confidence
  disclaimer: string
}

export interface ErrorResponse {
  status: string
  message: string
}
