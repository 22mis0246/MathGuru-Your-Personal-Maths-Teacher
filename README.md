# MathGuru – Your Personal Maths Teacher

MathGuru is an AI-powered maths tutoring web application designed for Class 10 students. Students can upload a handwritten maths question along with their attempted solution and receive personalized guidance to understand their mistakes and arrive at the correct answer.

## Live Application

- **Live Demo:** https://mathguru-frontend.onrender.com
- **GitHub:** https://github.com/22mis0246/MathGuru-Your-Personal-Maths-Teacher

**Note:** Since the backend is hosted on Render's free tier, the initial image analysis may take around 30–60 seconds due to a cold start.
<img width="1870" height="935" alt="image" src="https://github.com/user-attachments/assets/0be0ccb1-ad95-46fc-a716-df1bb8bcdbc1" />


## Tech Stack

- **Frontend:** React.js, Vite, CSS, KaTeX
- **Backend:** Python, FastAPI
- **AI:** Google Gemini API
- **Session Management:** In-memory Python dictionary
- **Deployment:** Render

## Problem Approach

I approached this problem from the perspective of a Class 10 student who is trying to solve a maths problem without a teacher around.

The obvious approach would be to upload the image to an LLM and directly generate the corrected solution. However, this does not necessarily help the student understand where their reasoning went wrong.

During my school days, I understood concepts better when teachers explained them using real-life examples and analogies. I applied the same approach to MathGuru.

Initially, I experimented with prompt-based tutoring. However, the AI sometimes kept generating different analogies without progressing towards the actual mathematical solution. To address this, I introduced a structured adaptive tutoring engine with six assistance levels.

## Adaptive Teaching Strategy

| Level | Teaching approach |
|---|---|
| 1 | Introduce the concept using a real-life analogy |
| 2 | Provide a simpler example or hint |
| 3 | Help identify the incorrect step |
| 4 | Explain the corrected mathematical step |
| 5 | Provide step-by-step guidance |
| 6 | Provide the complete solution and explanation |

The assistance level increases when the student struggles and returns to minimal assistance when the student demonstrates understanding.

After solving the original problem, the AI generates a similar question with different values to verify independent understanding.

## Application Workflow

1. Student uploads a maths question and attempted solution.
2. Gemini analyzes the image, identifies the mistake and extracts the underlying mathematical concept.
3. The backend creates a tutoring session and stores the analysis temporarily.
4. The AI provides personalized guidance based on the student's responses and assistance level.
5. The student solves a similar practice question independently to demonstrate understanding.

No database or permanent image storage is required for this prototype.

## Project Structure

```text
MathGuru/
├── backend/
│   ├── main.py
│   ├── ai.py
│   ├── tutor.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app.jsx
│   │   ├── app.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

- `main.py` – Handles API endpoints and student sessions.
- `ai.py` – Handles Gemini integration, prompt engineering, image analysis and AI responses.
- `tutor.py` – Defines teaching strategies and adaptive assistance levels.

## Test Cases

Manual testing was performed using the following question:

**Question:** 2(x + 3) = 10

**Incorrect student answer:** x = 3.5

**Actual answer:** x = 2

| Test case | Observed behaviour |
|---|---|
| Handwritten image upload | Successfully extracted the question and analyzed the attempted solution |
| Quick learner | Provided minimal assistance and guided the student towards the correct answer |
| Struggling learner | Progressively increased assistance based on repeated confusion |
| Complete solution request | Provided the complete mathematical solution |
| Independent verification | Generated a similar question to assess understanding |
| Mathematical formatting | Rendered mathematical expressions using KaTeX |
| Production deployment | Successfully connected the deployed frontend and backend |

## Known Limitations and Future Improvements

- **LLM consistency:** At assistance level six, the AI occasionally continues providing simpler hints instead of revealing the complete solution. This depends on the student's response and the prompt instructions. I would improve this by enforcing complete solution disclosure through backend logic.
- **Mathematical accuracy:** AI-generated solutions may occasionally contain errors. I would introduce symbolic mathematical verification using tools such as SymPy.
- **Handwriting recognition:** Poor-quality images or unclear handwriting may affect analysis accuracy.
- **Session persistence:** Sessions are stored in memory and are lost when the backend restarts. Redis could be introduced for reliable session management.
- **Visual learning:** Interactive diagrams, graphs and animations could improve understanding of geometry and other mathematical concepts.
- **API limitations:** Gemini API rate limits and Render cold starts may affect response times and availability.

## How to Run Locally

### Prerequisites

- Python
- Node.js and npm
- Gemini API key from Google AI Studio

### 1. Clone the repository

```bash
git clone https://github.com/22mis0246/MathGuru-Your-Personal-Maths-Teacher.git
cd MathGuru-Your-Personal-Maths-Teacher
```

### 2. Start the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

### 3. Start the frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## AI-Assisted Development

ChatGPT was used to generate and refine the frontend UI code to create a colorful, interactive and student-friendly learning experience.

The development process, including incremental improvements, prompt refinements and deployment configurations, is documented through Git commit messages.

## Conclusion

MathGuru focuses on helping students understand mathematical concepts rather than simply providing answers. The goal is to adapt the teaching approach to each student's understanding and encourage independent problem-solving.

## Author

**Naveen Raj M**  
Integrated M.Tech – Software Engineering  
VIT, Vellore
