from google import genai
from dotenv import load_dotenv
import os

load_dotenv(".env")

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

for model in [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
]:
    try:
        response = client.models.generate_content(
            model=model,
            contents="hello"
        )
        print(model, "SUCCESS")
        print(response.text)
    except Exception as e:
        print(model, "FAILED")
        print(e)
