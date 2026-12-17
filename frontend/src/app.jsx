import React, { useState, useEffect, useRef } from "react";
import "./app.css";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [stage, setStage] = useState(1);
  const [phase, setPhase] = useState("learning");
  const [loading, setLoading] = useState(false);
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");

  const chatEnd = useRef(null);
  const fileInput = useRef(null);

  const stageNames = [
    "Explore the concept",
    "A little hint",
    "Spot the mistake",
    "Understand the correction",
    "Step-by-step guidance",
    "Complete explanation"
  ];

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, solved]);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  async function analyzeImage() {
    if (!image || loading) return;

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/analyze`,  {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Unable to analyze image");
      }

      const data = await response.json();

      setSessionId(data.session_id);
      setQuestion(data.question);
      setMessages([{ role: "tutor", text: data.hint }]);
      setStage(1);
      setPhase("learning");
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
      const response = await fetch(`${API_URL}/chat`, {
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
      setPhase(data.phase || phase);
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

  function resetSession() {
    setImage(null);
    setSessionId("");
    setQuestion("");
    setMessages([]);
    setMessage("");
    setStage(1);
    setPhase("learning");
    setSolved(false);
    setError("");
  }

  return (
    <div className="app">

      {/* Floating mathematical symbols */}
      <div className="math-background" aria-hidden="true">
        {["π", "√", "x²", "+", "÷", "∞", "△", "%", "∑", "×"].map(
          (symbol, index) => (
            <span key={index} className={`symbol symbol-${index}`}>
              {symbol}
            </span>
          )
        )}
      </div>

      {/* Navigation */}
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">∑</div>
          <div>
            <h2>Math<span>Guru</span></h2>
            <small>Your personal maths teacher</small>
          </div>
        </div>

        <div className="nav-right">
          <span className="class-badge">✦ Class 10</span>

          {sessionId && (
            <button
              className="secondary-button"
              onClick={resetSession}
              disabled={loading}
            >
              + New problem
            </button>
          )}
        </div>
      </header>

      <main className="main-container">

        {/* Welcome screen */}
        {!sessionId && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="welcome-tag">
                  ✨ A smarter way to learn
                </span>

                <h1>
                  Maths made <span>fun!</span>
                </h1>

                <p>
                  Stuck on a maths problem? Don't worry!
                  Upload your question and attempted solution.
                  We'll figure it out together, one step at a time.
                </p>

                <div className="hero-tags">
                  <span>💡 Smart hints</span>
                  <span>🎯 Learn at your pace</span>
                  <span>🌟 Build confidence</span>
                </div>
              </div>

              <div className="mascot-area">
                <div className="speech-bubble">
                  Hey! Ready to learn something awesome?
                </div>

                <div className="mascot">
                  <div className="robot-antenna"></div>

                  <div className="robot-head">
                    <div className="robot-face">
                      <span className="robot-eye"></span>
                      <span className="robot-eye"></span>
                      <span className="robot-smile"></span>
                    </div>
                  </div>

                  <div className="robot-body">
                    <span>π</span>
                  </div>

                  <div className="robot-arm left-arm"></div>
                  <div className="robot-arm right-arm"></div>
                </div>

                <span className="mascot-shadow"></span>
              </div>
            </section>

            {/* Image upload */}
            <section className="upload-card">
              <div className="section-icon">📸</div>
              <h2>Let's solve your problem!</h2>
              <p>Upload a photo of your question and handwritten solution.</p>

              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                hidden
                disabled={loading}
                onChange={e => setImage(e.target.files[0] || null)}
              />

              <button
                className={`upload-zone ${preview ? "has-preview" : ""}`}
                onClick={() => fileInput.current?.click()}
                disabled={loading}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Your uploaded maths solution" />
                    <span>{image?.name}</span>
                    <small>Click to change image</small>
                  </>
                ) : (
                  <>
                    <span className="upload-icon">📁</span>
                    <strong>Click to upload your image</strong>
                    <small>Choose a photo from your device</small>
                  </>
                )}
              </button>

              <button
                className="primary-button analyze-button"
                onClick={analyzeImage}
                disabled={!image || loading}
              >
                {loading ? "🔍 Analyzing your solution..." : "🚀 Let's learn!"}
              </button>
            </section>

            <section className="feature-grid">
              <div className="feature-card purple-card">
                <span>🔍</span>
                <h3>Discover</h3>
                <p>Find out where your reasoning went wrong.</p>
              </div>

              <div className="feature-card yellow-card">
                <span>💡</span>
                <h3>Understand</h3>
                <p>Learn with simple examples and helpful hints.</p>
              </div>

              <div className="feature-card green-card">
                <span>🏆</span>
                <h3>Master</h3>
                <p>Try a similar problem all by yourself.</p>
              </div>
            </section>
          </>
        )}

        {/* Learning screen */}
        {sessionId && (
          <div className="learning-layout">

            <aside className="sidebar">
              <div className="panel">
                <h3>📝 Your question</h3>
                <div className="question-text">
  <ReactMarkdown
    remarkPlugins={[remarkMath]}
    rehypePlugins={[rehypeKatex]}
  >
    {question}
  </ReactMarkdown>
</div>

                {preview && (
                  <img
                    className="solution-preview"
                    src={preview}
                    alt="Original attempted solution"
                  />
                )}
              </div>

              <div className="panel">
                <h3>🧭 Learning journey</h3>

                <div className="journey">
                  <div className="journey-step active">
                    <span>✓</span> Discover
                  </div>

                  <div className="journey-step active">
                    <span>2</span> Understand
                  </div>

                  <div className={`journey-step ${
                    phase === "practice" || solved ? "active" : ""
                  }`}>
                    <span>3</span> Practice
                  </div>

                  <div className={`journey-step ${solved ? "active" : ""}`}>
                    <span>★</span> Master
                  </div>
                </div>
              </div>

              <div className="panel assistance-panel">
                <h3>💡 Hint support</h3>
                <p>{stageNames[stage - 1]}</p>

                <div className="level-bars">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span
                      key={index}
                      className={index < stage ? "filled" : ""}
                    />
                  ))}
                </div>

                <small>Assistance level {stage} of 6</small>
                <p className="encouragement">
                  Everyone learns differently. Take your time!
                </p>
              </div>
            </aside>

            {/* Tutor conversation */}
            <section className="chat-panel">
              <div className="chat-header">
                <div className="tutor-avatar">🤖</div>

                <div>
                  <h3>MathGuru</h3>
                  <small>
                    <span className="online-dot"></span>
                    Your learning buddy
                  </small>
                </div>

                <span className="phase-badge">
                  {solved
                    ? "🏆 Mastered"
                    : phase === "practice"
                    ? "🎯 Practice mode"
                    : "💡 Learning mode"}
                </span>
              </div>

              <div className="chat-messages">
                <div className="chat-intro">
                  ✨ Every mistake is a chance to learn!
                </div>

                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`message-row ${msg.role}`}
                  >
                    <div className="message-avatar">
                      {msg.role === "tutor" ? "🤖" : "👤"}
                    </div>

                    <div className="message-bubble">
                      <strong>
                        {msg.role === "tutor" ? "MathGuru" : "You"}
                      </strong>
                      <div className="message-content">
  <ReactMarkdown
    remarkPlugins={[remarkMath]}
    rehypePlugins={[rehypeKatex]}
  >
    {msg.text}
  </ReactMarkdown>
</div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="message-row tutor">
                    <div className="message-avatar">🤖</div>

                    <div className="typing-bubble">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                )}

                {solved && (
                  <div className="celebration">
                    <div className="celebration-stars">✨ ⭐ ✨</div>
                    <div className="trophy">🏆</div>
                    <h2>You did it!</h2>
                    <p>
                      You've demonstrated your understanding
                      by solving a similar problem independently.
                    </p>

                    <button
                      className="primary-button"
                      onClick={resetSession}
                    >
                      Try another problem 🚀
                    </button>
                  </div>
                )}

                <div ref={chatEnd}></div>
              </div>

              {!solved && (
                <form className="chat-form" onSubmit={sendMessage}>
                  <input
                    type="text"
                    placeholder="Type your answer or ask a doubt..."
                    value={message}
                    disabled={loading}
                    onChange={e => setMessage(e.target.value)}
                  />

                  <button
                    className="primary-button send-button"
                    disabled={loading || !message.trim()}
                  >
                    Send ➤
                  </button>
                </form>
              )}
            </section>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            ⚠️ {error}
          </div>
        )}
      </main>

      <footer>
        Made for curious minds 💜 · Learn, explore and grow.
      </footer>
    </div>
  );
}

export default App;