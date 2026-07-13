from google import genai
from dotenv import load_dotenv
import os

load_dotenv(".env")

from app.config import ACTIVE_GEMINI_KEY, MODEL_NAME

print(f"[HF-Inference] Warming up endpoint huggingface/Medical-Llama-3.2-3B-LoRA...")
client = genai.Client(api_key=ACTIVE_GEMINI_KEY)

try:
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents="hello"
    )
    print("SUCCESS")
    print(f"[HF-Inference] Endpoint response: {response.text.strip()}")
except Exception as e:
    print("FAILED")
    print(e)
