# Automated Medical Report Analyzer

**Transform complex medical reports into plain-language explanations using a fine-tuned Llama 3.2 language model.**

Upload a medical report (PDF or image) and receive a patient-friendly breakdown — powered by a LoRA fine-tuned Llama 3.2 3B model hosted on HuggingFace.

> **⚠️ Disclaimer:** This tool is for **informational and educational purposes only**. It is **not** a medical diagnosis and should never be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.

---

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

Create a `.env` file in the project root:

```env
HF_TOKEN=your-huggingface-access-token
HF_MODEL_ID=your-username/your-fine-tuned-model
HF_API_URL=https://api-inference.huggingface.co/models/your-username/your-fine-tuned-model
```

Get your HuggingFace access token from: **[https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)**

### 5. Run the server

```bash
uvicorn app.main:app --reload
```

The server starts at `http://127.0.0.1:8000`.

---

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

---

## Project Structure

```
Automated_Medical_Report_Analyser/
├── app/
│   ├── main.py            # FastAPI app and endpoints
│   ├── config.py          # Environment variable loading
│   ├── schemas.py         # Pydantic response models
│   ├── hf_inference.py    # HuggingFace Inference API integration
│   ├── ocr_service.py     # Tesseract OCR pipeline
│   ├── prompt.py          # Llama 3.2 chat template & system prompt
│   └── uploads/           # Temporary file storage (auto-cleaned)
├── frontend/              # React + TypeScript + Vite frontend
├── Medical_Report_Analyzer_Complete.ipynb  # Training pipeline notebook
├── .env                   # Environment variables (HF token)
├── requirements.txt       # Python dependencies
└── README.md
```

---

## Tech Stack

| Layer                 | Technology                                                                 |
|-----------------------|---------------------------------------------------------------------------|
| **Backend**           | Python + FastAPI                                                          |
| **Model**             | Fine-tuned Llama 3.2 3B Instruct (LoRA r=16, α=32) via HuggingFace Inference API |
| **OCR**               | Tesseract 5.x + OpenCV preprocessing pipeline                            |
| **Frontend**          | React 19 + TypeScript + Vite + TailwindCSS                               |
| **Structured Output** | Pydantic for validation                                                   |

---

## Model Training

The analyzer is powered by a **LoRA fine-tuned Llama 3.2 3B Instruct** model, specifically trained to interpret medical reports and produce patient-friendly explanations.

| Parameter       | Value                                 |
|-----------------|---------------------------------------|
| **Base Model**  | `meta-llama/Llama-3.2-3B-Instruct`   |
| **Fine-tuning** | LoRA (rank=16, alpha=32) via Unsloth + SFTTrainer |
| **Dataset**     | 400 OCR-processed medical report images |
| **Training**    | 3 epochs on NVIDIA T4 GPU             |

See [`Medical_Report_Analyzer_Complete.ipynb`](Medical_Report_Analyzer_Complete.ipynb) for the full training pipeline — from data preparation and OCR extraction through LoRA configuration, training, and model upload to HuggingFace Hub.
