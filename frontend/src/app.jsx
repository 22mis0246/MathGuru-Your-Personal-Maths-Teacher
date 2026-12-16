import { useState } from "react";
import "./app.css";
import React from "react";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
const [question, setQuestion] = useState("");

  async function analyzeImage() {
    if (!image) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setSessionId(data.session_id);
setQuestion(data.question);
setResult(data.hint);
    } catch {
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>MathGuru</h1>
      <p>Your Personal Maths Teacher</p>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button onClick={analyzeImage} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>
      {question && <h3>{question}</h3>}

      <pre style={{ whiteSpace: "pre-wrap" }}>{result}</pre>
    </div>
  );
}

export default App;