import { useState, useRef, useEffect } from "react";
import "./AIAssistant.css";

const SUGGESTIONS = [
  "Generate a quiz about photosynthesis",
  "Summarise Chapter 5 of Physics",
  "Create an assignment rubric for essay writing",
  "List 10 key Biology terms with definitions",
];

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm your AI classroom assistant. Ask me anything — generate quiz questions, summarise topics, create rubrics, or get lesson ideas." },
  ]);
  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);

    try {
      const history = messages
        .filter((m) => m.role !== "assistant" || messages.indexOf(m) > 0)
        .map((m) => ({ role: m.role, content: m.text }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a helpful AI assistant for a smart classroom app used by teachers. Help with quiz generation, lesson summaries, assignment rubrics, study materials, and student progress analysis. Keep responses clear and educational.",
          messages: [...history, { role: "user", content: msg }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't get a response.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", text: "Error connecting to AI. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-assistant">
      <div className="page-header">
        <h1>✦ AI Assistant</h1>
        <p>Powered by Claude — your intelligent classroom co-pilot.</p>
      </div>

      <div className="chat-container card">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.role}`}>
              {m.role === "assistant" && <span className="msg-avatar">✦</span>}
              <div className="msg-bubble">{m.text}</div>
            </div>
          ))}
          {loading && (
            <div className="message assistant">
              <span className="msg-avatar">✦</span>
              <div className="msg-bubble typing">
                <span/><span/><span/>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="suggestion-chip" onClick={() => send(s)}>{s}</button>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            placeholder="Ask anything about your classroom…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            disabled={loading}
          />
          <button className="btn btn-primary send-btn" onClick={() => send()} disabled={loading || !input.trim()}>
            Send ↑
          </button>
        </div>
      </div>
    </div>
  );
}
