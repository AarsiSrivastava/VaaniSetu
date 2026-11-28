
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatResponse {
  reply: string;
  student: string;
}

function AIAssistant() {
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm VaaniSetu, your AI campus assistant. Ask me anything about your studies, programming, or academic topics. You can chat in Hindi or English!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async (event: React.FormEvent) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: message },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const history = updatedMessages
        .slice(1, -1)
        .slice(-10);

      const response = await api.post<ChatResponse>(
        "/assistant/chat",
        {
          message,
          history,
        }
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: response.data.reply,
        },
      ]);
    } catch (err: any) {
      console.error("AI Assistant error:", err);

      const status = err.response?.status;

      if (status === 401) {
        setError("Your session has expired. Please log in again.");
      } else if (status === 429) {
        setError("AI usage limit reached. Please try again later.");
      } else if (status === 503) {
        setError(
          err.response?.data?.detail ||
            "AI service is currently unavailable."
        );
      } else {
        setError(
          err.response?.data?.detail ||
            "Unable to connect to VaaniSetu. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  const handleNewChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Hello again! I'm ready to help you. What would you like to learn today?",
      },
    ]);
    setError("");
    setInput("");
  };

  return (
    <div className="ai-assistant-page">
      <header className="ai-header">
        <div className="ai-brand">
          <Link to="/student/dashboard" className="ai-logo">
            VaaniSetu
          </Link>
          <span>AI Campus Assistant</span>
        </div>

        <div className="ai-header-actions">
          <Link to="/student/dashboard" className="ai-back-button">
            Dashboard
          </Link>

          <button
            className="ai-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="ai-main">
        <section className="ai-chat-card">
          <div className="ai-chat-heading">
            <div>
              <span className="ai-status">
                <span className="ai-status-dot"></span>
                AI Assistant Online
              </span>

              <h1>How can I help you today?</h1>

              <p>
                Your intelligent learning companion for academics
                and campus-related guidance.
              </p>
            </div>

            <button
              className="ai-new-chat"
              onClick={handleNewChat}
              disabled={loading}
            >
              + New Chat
            </button>
          </div>

          <div className="ai-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`ai-message-row ${message.role}`}
              >
                <div className="ai-avatar">
                  {message.role === "assistant" ? "V" : "S"}
                </div>

                <div className="ai-message-content">
                  <span className="ai-message-name">
                    {message.role === "assistant"
                      ? "VaaniSetu"
                      : "You"}
                  </span>

                  <div className="ai-message-bubble">
                    {message.content}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="ai-message-row assistant">
                <div className="ai-avatar">V</div>

                <div className="ai-message-content">
                  <span className="ai-message-name">
                    VaaniSetu
                  </span>

                  <div className="ai-message-bubble ai-typing">
                    Thinking...
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div className="ai-error">
              {error}

              {error.includes("session has expired") && (
                <Link to="/login"> Login again</Link>
              )}
            </div>
          )}

          <form className="ai-input-area" onSubmit={handleSend}>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask VaaniSetu anything... (Hindi or English)"
              rows={2}
              maxLength={4000}
              disabled={loading}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey
                ) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />

            <button
              type="submit"
              className="ai-send-button"
              disabled={!input.trim() || loading}
            >
              {loading ? "Sending..." : "Send ↑"}
            </button>
          </form>

          <p className="ai-disclaimer">
            VaaniSetu AI can make mistakes. Verify important
            academic and college-related information.
          </p>
        </section>
      </main>
    </div>
  );
}

export default AIAssistant;
