# Automated Medical Report Analyzer

Upload a medical report (PDF) and receive a patient-friendly explanation powered by Google Gemini.

> **Disclaimer:** This tool is for informational and educational purposes only. It is not a medical diagnosis or a substitute for professional medical advice.

## Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd Automated_Medical_Report_Analyser
```

### 2. Create a virtual environment

```bash
python -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=your-actual-api-key
MODEL_NAME=gemini-2.0-flash
```

Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey).

### 5. Run the server

```bash
uvicorn app.main:app --reload
```

The server starts at `http://127.0.0.1:8000`.

## Usage

### Health Check

```bash
curl http://127.0.0.1:8000/health
```

### Analyze a Report

```bash
curl -X POST http://127.0.0.1:8000/analyze \
  -F "file=@path/to/your/report.pdf"
```

Or open **http://127.0.0.1:8000/docs** for the interactive Swagger UI.

## Project Structure

```
Automated_Medical_Report_Analyser/
├── app/
│   ├── main.py            # FastAPI app and endpoints
│   ├── config.py          # Environment variable loading
│   ├── schemas.py         # Pydantic response models
│   ├── gemini_service.py  # Gemini API integration
│   ├── prompt.py          # System instruction for Gemini
│   └── uploads/           # Temporary file storage (auto-cleaned)
├── sample_reports/        # Test PDFs
├── .env.example           # Environment variable template
├── requirements.txt       # Python dependencies
└── README.md
```

## Tech Stack

- **Python** + **FastAPI**
- **Google Gemini API** (via `google-genai` SDK)
- **Pydantic** for structured output validation
