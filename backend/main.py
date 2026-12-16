from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ai import analyze_image
app = FastAPI()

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

    return {"analysis": result}