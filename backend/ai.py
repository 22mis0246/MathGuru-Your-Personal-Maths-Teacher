import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def analyze_image(image, mime_type):
    prompt = """
    Read the handwritten maths question and attempted solution.

    Extract:
    1. Original question
    2. Student's solution steps
    3. First incorrect step
    4. Reason for the mistake
    5. Correct solution

    If the handwriting is unclear, mention it.
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=[
            prompt,
            types.Part.from_bytes(
                data=image,
                mime_type=mime_type
            )
        ]
    )

    return response.text