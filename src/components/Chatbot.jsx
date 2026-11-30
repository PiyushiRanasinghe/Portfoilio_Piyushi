import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { generateChatbotReply, SUGGESTED_PROMPTS } from "../utils/chatbotEngine";

const INITIAL_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text: "Hi! 👋 I'm **Piyushi's AI Assistant**. Ask me about her internships at **Phenom Corp** & **SLT**, **Microservices & AI/IoT projects**, **skills**, or **contact details**.",
  links: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
  ],
};

function FormattedText({ text }) {
  const lines = text.split("\n");
  return (
    <div style={{ display: "grid", gap: "0.35rem" }}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return null;
        const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
        return (
          <p key={lineIdx} style={{ margin: 0 }}>
            {parts.map((part, idx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return <strong key={idx}>{part.slice(2, -2)}</strong>;
              }
              if (part.startsWith("*") && part.endsWith("*")) {
                return <em key={idx}>{part.slice(1, -1)}</em>;
              }
              return <span key={idx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export default function Chatbot({ isOpen, onToggle, onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const titleId = useId();
  const inputId = useId();
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = prefersReduced ? 0 : 280;

    setIsTyping(true);
    setTimeout(() => {
      const reply = generateChatbotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: reply.text,
          links: reply.links,
        },
      ]);
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setIsTyping(false);
    inputRef.current?.focus();
  };

  return (
    <div className="chatbot-root">
      {isOpen && (
        <section
          className="chatbot-panel"
          aria-labelledby={titleId}
          aria-label="Piyushi AI Portfolio Assistant"
        >
          <div className="chatbot-header">
            <div className="chatbot-identity">
              <div className="chatbot-avatar" aria-hidden="true">
                <Bot size={19} />
              </div>
              <div>
                <h2 id={titleId} className="chatbot-title">
                  Piyushi&apos;s AI
                </h2>
                <p className="chatbot-subtitle">Instant CV &amp; Project Q&amp;A</p>
              </div>
            </div>

            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-action"
                onClick={handleReset}
                aria-label="Reset conversation"
              >
                <RotateCcw size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="chatbot-icon-action"
                onClick={() => {
                  onClose();
                  launcherRef.current?.focus();
                }}
                aria-label="Close AI assistant"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="chatbot-messages" aria-live="polite" aria-relevant="additions">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg ${msg.sender}`}>
                <FormattedText text={msg.text} />
                {msg.links && msg.links.length > 0 && (
                  <div className="chat-msg-links">
                    {msg.links.map((link) => (
                      <a key={link.href} href={link.href} className="chat-jump-link">
                        <span>{link.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="chat-msg bot typing-bubble" aria-label="Typing">
                <span className="typing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="chatbot-suggestions" aria-label="Suggested questions">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="suggestion-chip"
                onClick={() => sendMessage(prompt)}
                disabled={isTyping}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <label htmlFor={inputId} className="visually-hidden">
              Ask a question about Piyushi&apos;s CV
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              className="chatbot-input"
              placeholder="Ask about skills, projects, SLT..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="chatbot-send-btn"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="chatbot-launcher"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {isOpen ? (
          <>
            <X size={18} aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Sparkles size={18} aria-hidden="true" />
            <span>Ask Piyushi&apos;s AI</span>
          </>
        )}
      </button>
    </div>
  );
}
