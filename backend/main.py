from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ai import analyze_image
from uuid import uuid4
app = FastAPI()
sessions = {}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {"message": "MathGuru API is running"}

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    image = await file.read()
    result = analyze_image(image, file.content_type)

    session_id = str(uuid4())

    sessions[session_id] = {
        "analysis": result,
        "stage": 1,
        "history": [],
        "completed": False
    }

    return {
        "session_id": session_id,
        "question": result["question"],
        "hint": result["first_hint"]
    }