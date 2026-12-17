import React, { useState } from "react";
import "./app.css";

function App() {
  const [image, setImage] = useState(null);
  const [sessionId, setSessionId] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [stage, setStage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");

  async function analyzeImage() {
    if (!image) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Unable to analyze image");
      }

      const data = await response.json();

      setSessionId(data.session_id);
      setQuestion(data.question);
      setMessages([
        { role: "tutor", text: data.hint }
      ]);
      setStage(1);
      setSolved(false);
      setMessage("");
    } catch {
      setError("Image analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim() || loading || solved) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          session_id: sessionId,
          message: message
        })
      });

      if (!response.ok) {
        throw new Error("Unable to send message");
      }

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        { role: "student", text: message },
        { role: "tutor", text: data.reply }
      ]);

      setStage(data.stage);
      setMessage("");

      if (data.status === "mastered") {
        setSolved(true);
      }
    } catch {
      setError("Unable to get a response. Please try again.");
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
        disabled={loading}
        onChange={e => setImage(e.target.files[0])}
      />

      <button onClick={analyzeImage} disabled={loading}>
        Upload and Analyze
      </button>

      {error && <p>{error}</p>}

      {sessionId && (
        <div>
          <h3>{question}</h3>
          <p>Assistance Level: {stage}/6</p>

          {messages.map((msg, index) => (
            <div key={index} className={msg.role}>
              <strong>
                {msg.role === "tutor" ? "MathGuru" : "You"}
              </strong>

              <p style={{ whiteSpace: "pre-wrap" }}>
                {msg.text}
              </p>
            </div>
          ))}

          {!solved && (
            <form onSubmit={sendMessage}>
              <input
                type="text"
                placeholder="Enter your answer or doubt..."
                value={message}
                disabled={loading}
                onChange={e => setMessage(e.target.value)}
              />

              <button disabled={loading || !message.trim()}>
                Send
              </button>
            </form>
          )}

          {solved && (
            <h3>Great work! You have understood the concept.</h3>
          )}
        </div>
      )}

      {loading && <p>MathGuru is thinking...</p>}
    </div>
  );
}

export default App;