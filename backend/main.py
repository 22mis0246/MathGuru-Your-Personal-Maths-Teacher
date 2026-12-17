from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ai import analyze_image
from uuid import uuid4
import os
from fastapi import HTTPException
from pydantic import BaseModel
from ai import teach_student
from tutor import get_strategy, update_stage
app = FastAPI()
sessions = {}
class ChatRequest(BaseModel):
    session_id: str
    message: str

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        os.getenv("FRONTEND_URL", "http://localhost:5173")
    ],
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
        "history": [
    {"tutor": result["first_hint"]}
],
"phase": "learning",
        "completed": False
        
    }

    return {
        "session_id": session_id,
        "question": result["question"],
        "hint": result["first_hint"]
    }
@app.post("/chat")
def chat(request: ChatRequest):
    session = sessions.get(request.session_id)

    if session is None:
        raise HTTPException(404, "Session not found")

    if not request.message.strip():
        raise HTTPException(400, "Message cannot be empty")

    if session["completed"]:
        raise HTTPException(400, "Learning session completed")

    stage = session["stage"]

    strategy = get_strategy(stage)
    next_strategy = get_strategy(min(stage + 1, 6))

    result = teach_student(
        session,
        request.message,
        strategy,
        next_strategy
    )

    status = result["status"]
    reply = result["reply"]

    update_stage(session, status)

    session["history"].append({
        "student": request.message,
        "tutor": reply
    })

    if status == "practice":
        session["phase"] = "practice"
        session["stage"] = 1

    elif status == "mastered":
        session["completed"] = True

    return {
    "reply": reply,
    "stage": session["stage"],
    "status": status,
    "phase": session["phase"]
    }