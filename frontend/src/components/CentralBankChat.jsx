import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Radio, Send } from "lucide-react";
import { C, mono, sans, CHAT_SEED, BOE_SUMMARY } from "../constants/forexData";
import { PageHeader } from "./Common";

export function ChatBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} px-4 sm:px-6 py-1.5`}>
      <div
        className="px-3 py-2.5"
        style={{
          maxWidth: "88%",
          background: isUser ? C.bgPanelAlt : "transparent",
          border: `1px solid ${isUser ? C.borderLight : C.border}`,
        }}
      >
        {!isUser && (
          <div className="flex items-center gap-1.5 mb-1.5">
            <Sparkles size={11} style={{ color: C.gold }} />
            <span style={{ ...mono, color: C.gold, fontSize: 9.5, letterSpacing: "0.08em" }}>SENTIMENT AGENT</span>
          </div>
        )}
        {msg.text === "__BOE_SUMMARY__" ? (
          <div className="flex flex-col gap-1.5">
            <span style={{ ...sans, color: C.white, fontSize: 12, lineHeight: 1.5 }}>
              Summary of GBP-tagged coverage, trailing 14 days:
            </span>
            <ul className="flex flex-col gap-1.5 pl-3.5" style={{ listStyle: "disc" }}>
              {BOE_SUMMARY.map((line, i) => (
                <li key={i} style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <span 
            style={{ 
              ...sans, 
              color: isUser ? C.white : C.muted, 
              fontSize: 12, 
              lineHeight: 1.5,
              whiteSpace: "pre-line" // Important to render bullet newlines correctly!
            }}
          >
            {msg.text}
          </span>
        )}
      </div>
    </div>
  );
}

export default function CentralBankChat() {
  const [messages, setMessages] = useState(CHAT_SEED);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, thinking]);

  const handleSend = async () => {
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "user", text: q }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((m) => [...m, { role: "agent", text: data.text }]);
      } else {
        throw new Error("Chat request failed");
      }
    } catch (error) {
      console.warn("Backend chat unavailable, using simulation response:", error);
      setTimeout(() => {
        setMessages((m) => [
          ...m,
          {
            role: "agent",
            text:
              "Query received. [Offline mode] Cross-referencing the local archives returns a mixed tone. Please start the backend FastAPI server to search your SQLite database context directly!",
          },
        ]);
      }, 800);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <PageHeader
        index="04"
        title="Central Bank Agent"
        subtitle="Ask natural-language questions about the stored news archive and get a sourced, bulleted summary back."
        right={
          <span className="flex items-center gap-1.5">
            <Radio size={11} style={{ color: C.green }} />
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>ARCHIVE QUERY</span>
          </span>
        }
      />
      <div ref={scrollRef} className="custom-scroll overflow-y-auto flex-1 min-h-0 py-2">
        {messages.map((m, i) => (
          <ChatBubble key={i} msg={m} />
        ))}
        {thinking && (
          <div className="flex justify-start px-4 sm:px-6 py-1.5">
            <div className="px-3 py-2.5" style={{ border: `1px solid ${C.border}` }}>
              <span style={{ ...mono, color: C.mutedDim, fontSize: 11 }} className="typing-dots">
                PROCESSING
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 p-3 sm:p-4 flex-shrink-0" style={{ borderTop: `1px solid ${C.border}` }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Query the sentiment archive..."
          className="flex-1 px-3 py-2 outline-none min-w-0"
          style={{ ...sans, background: C.bgPanelAlt, border: `1px solid ${C.border}`, color: C.white, fontSize: 12 }}
        />
        <button
          onClick={handleSend}
          className="p-2 flex items-center justify-center flex-shrink-0"
          style={{ background: C.white, border: `1px solid ${C.white}`, cursor: "pointer" }}
        >
          <Send size={14} style={{ color: C.bg }} />
        </button>
      </div>
    </div>
  );
}
