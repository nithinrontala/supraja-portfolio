import { FormEvent, useEffect, useRef, useState } from "react";
import {
  MdAutoAwesome,
  MdClose,
  MdExpandLess,
  MdExpandMore,
  MdOpenInNew,
  MdSend,
} from "react-icons/md";
import { QUICK_PROMPTS } from "../data/resumeKnowledgeBase";
import { queryResumeRag, RetrievedChunk } from "./utils/resumeRag";
import { getSmoother } from "./utils/smoother";
import "./styles/ResumeChatbot.css";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  bullets?: string[];
  sources?: RetrievedChunk[];
  matchedIds?: string[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! Ask me about Supraja's resume—AWS and Snowflake pipelines, streaming data, data quality, experience, education, or projects.",
  sources: [
    {
      id: "exp-savan",
      section: "Experience",
      title: "Savan IPA LLC — Data Engineer (May 2026 – Present)",
      anchor: "#experience",
      score: 10,
      confidence: 96,
      snippet:
        "Data Engineer at Savan IPA LLC working across AWS Redshift, Athena, PySpark, Apache Airflow, S3, and Apache Iceberg.",
    },
    {
      id: "edu-unt",
      section: "Education",
      title: "Education — University of North Texas (M.S. Computer Science, 2025)",
      anchor: "#career",
      score: 9.2,
      confidence: 92,
      snippet:
        "Master of Science in Computer Science from the University of North Texas.",
    },
  ],
  matchedIds: ["exp-savan", "edu-unt"],
};

const ResumeChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [expandedContextId, setExpandedContextId] = useState<string | null>(
    null
  );
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
    inputRef.current?.focus();
  }, [messages, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const lastBot = [...messages]
      .reverse()
      .find((m) => m.role === "assistant" && m.matchedIds?.length);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const result = queryResumeRag(trimmed, lastBot?.matchedIds || []);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      role: "assistant",
      text: result.answer,
      bullets: result.bullets,
      sources: result.sources,
      matchedIds: result.matchedIds,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const jumpToSection = (anchor: string) => {
    const smoother = getSmoother();
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo(anchor, true, "top top");
    } else {
      const target = document.querySelector(anchor);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="rag-chatbot-root" data-cursor="disable">
      {isOpen && (
        <section
          className="rag-chatbot-panel"
          aria-label="Resume Walkthrough Assistant"
        >
          <header className="rag-chatbot-header">
            <div className="rag-chatbot-title-group">
              <span className="rag-chatbot-badge">
                <MdAutoAwesome />
              </span>
              <div>
                <h3>Resume RAG Assistant</h3>
                <p>BM25 + N-gram Retrieval &bull; Grounded Citations</p>
              </div>
            </div>
            <button
              type="button"
              className="rag-chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close resume assistant"
            >
              <MdClose />
            </button>
          </header>

          <div
            className="rag-chatbot-messages"
            ref={bodyRef}
            onWheel={(e) => e.stopPropagation()}
          >
            {messages.map((msg) => {
              const isExpanded = expandedContextId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`rag-msg ${
                    msg.role === "user" ? "rag-msg-user" : "rag-msg-bot"
                  }`}
                >
                  <p className="rag-msg-text">{msg.text}</p>
                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="rag-msg-bullets">
                      {msg.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="rag-rag-inspector">
                      <div className="rag-sources-bar">
                        <button
                          type="button"
                          className="rag-context-toggle"
                          onClick={() =>
                            setExpandedContextId(isExpanded ? null : msg.id)
                          }
                        >
                          <span>
                            Retrieved {msg.sources.length}{" "}
                            {msg.sources.length === 1 ? "chunk" : "chunks"} (
                            {msg.sources[0].confidence}% top match)
                          </span>
                          {isExpanded ? <MdExpandLess /> : <MdExpandMore />}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="rag-retrieved-list">
                          {msg.sources.map((src) => (
                            <div className="rag-retrieved-card" key={src.id}>
                              <div className="rag-retrieved-head">
                                <span className="rag-retrieved-title">
                                  {src.title}
                                </span>
                                <span className="rag-score-pill">
                                  {src.confidence}%
                                </span>
                              </div>
                              <p className="rag-retrieved-snippet">
                                {src.snippet}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="rag-msg-sources">
                        {msg.sources.map((src) => (
                          <button
                            type="button"
                            key={src.id}
                            className="rag-source-chip"
                            onClick={() => jumpToSection(src.anchor)}
                          >
                            <span>{src.section}</span>
                            <MdOpenInNew />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            className="rag-chatbot-prompts"
            onWheel={(e) => e.stopPropagation()}
          >
            {QUICK_PROMPTS.map((prompt) => (
              <button
                type="button"
                key={prompt}
                className="rag-prompt-chip"
                onClick={() => sendQuestion(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="rag-chatbot-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g. Does she know PySpark or AWS?)"
              aria-label="Ask a question about Supraja's resume"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question"
            >
              <MdSend />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="rag-chatbot-fab"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Resume AI" : "Open Resume AI Walkthrough"}
      >
        {isOpen ? <MdClose /> : <MdAutoAwesome />}
        <span>{isOpen ? "Close" : "Ask Resume AI"}</span>
      </button>
    </div>
  );
};

export default ResumeChatbot;
