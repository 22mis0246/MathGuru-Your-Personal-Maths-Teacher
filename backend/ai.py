import os
from dotenv import load_dotenv
from google import genai
from google.genai import types
import json

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def analyze_image(image, mime_type):
    prompt = """
    Analyze the maths question and the student's attempted solution.

    Return the following information:
    {
        "question": "",
        "student_steps": [],
        "incorrect_step": "",
        "concept": "",
        "misconception": "",
        "correct_solution": [],
        "correct_answer": "",
        "first_hint": ""
    }

    Keep the student's original steps unchanged.
    Treat the misconception as a possible reason, not a confirmed fact.
    If there is no mistake, set incorrect_step to null.
    The first hint should guide the student without revealing the answer.
    Do not guess unclear handwriting.
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=[
            prompt,
            types.Part.from_bytes(
                data=image,
                mime_type=mime_type
            )
        ],
        config={
            "response_mime_type": "application/json"
        }
    )

    return json.loads(response.text)