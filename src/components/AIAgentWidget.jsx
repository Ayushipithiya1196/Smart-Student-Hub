import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, Settings, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { api } from "../services/api";

async function callBrowserLLM({ provider, apiKey, systemPrompt, history, prompt }) {
  if (provider === "gemini" && apiKey) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...history.slice(-8).map((m) => ({
              role: m.sender === "user" ? "user" : "model",
              parts: [{ text: m.text }],
            })),
            { role: "user", parts: [{ text: prompt }] },
          ],
          generationConfig: { temperature: 0.7, maxOutputTokens: 500 },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini error ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (text) return { reply: text, mode: "Gemini 2.0 Flash" };
  }

  if (provider === "groq" && apiKey) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          ...history.slice(-8).map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text,
          })),
          { role: "user", content: prompt },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Groq error ${res.status}`);
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (text) return { reply: text, mode: "Llama 3.3 (Groq)" };
  }

  // Zero-key free conversational LLM endpoint (OpenAI-compatible)
  const res = await fetch("https://text.pollinations.ai/openai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai",
      messages: [
        { role: "system", content: systemPrompt },
        ...history.slice(-8).map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        })),
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) throw new Error(`AI network error ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from AI");
  return { reply: text, mode: "Live Conversational AI" };
}

function AIAgentWidget() {
  const { user } = useAuth();
  const { activities, opportunities } = useData();
  const [open, setOpen] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState(() => localStorage.getItem("ssh_ai_provider") || "gemini");
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("ssh_ai_key") || "");
  const [activeMode, setActiveMode] = useState("Conversational AI");

  const initialGreeting = {
    sender: "agent",
    text: `Hi ${user?.fullName?.split(" ")[0] || "there"}! Ask me anything naturally—like ChatGPT—about your college work, schedule, studies, or Smart Student Hub.`,
  };

  const [messages, setMessages] = useState([initialGreeting]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const buildSystemPrompt = () => {
    const pending = activities.filter((a) => a.status === "Pending");
    const approved = activities.filter((a) => a.status === "Approved");
    return `You are Smart Hub AI, a natural, friendly conversational assistant (like ChatGPT/Gemini) inside the "Smart Student Hub" web app.
Understand the user's question naturally and respond helpfully to ANYTHING they ask—college work, daily schedule, coding/studies, career advice, or website help. Never output canned templates.
Current User: ${user?.fullName || user?.name || "Student"} (Role: ${user?.role || "student"}, Dept: ${user?.department || "CSE"}).
Live Workspace Data: ${activities.length} activities (${approved.length} Approved, ${pending.length} Pending). Pending titles: ${pending.slice(0, 4).map((a) => `${a.title} by ${a.studentName}`).join("; ") || "None"}. Upcoming Opportunities: ${(opportunities || []).slice(0, 4).map((o) => `${o.title} (${o.organization}, Deadline: ${o.deadline})`).join("; ") || "None"}.`;
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem("ssh_ai_provider", provider);
    localStorage.setItem("ssh_ai_key", apiKey.trim());
    setShowKeyConfig(false);
  };

  const sendPrompt = async (text) => {
    const clean = (text || "").trim();
    if (!clean || loading) return;

    const historySnapshot = messages;
    setMessages((prev) => [...prev, { sender: "user", text: clean }]);
    setInput("");
    setLoading(true);

    const payload = {
      prompt: clean,
      history: historySnapshot.slice(-8),
      customApiKey: apiKey.trim(),
      customProvider: provider,
      clientContext: {
        user: { fullName: user?.fullName || user?.name, role: user?.role, department: user?.department },
        activities: activities.slice(0, 15),
        opportunities: (opportunities || []).slice(0, 6),
      },
    };

    // 1. Try Backend LLM + Atlas Vector Search RAG endpoint
    try {
      const res = user?.token ? await api.ai.assist(payload) : await api.ai.chat(payload);
      if (res?.success && res.data?.reply) {
        setActiveMode(res.data.mode || "AI + Atlas Vector RAG");
        setMessages((prev) => [...prev, { sender: "agent", text: res.data.reply }]);
        setLoading(false);
        return;
      }
    } catch {
      // Backend offline or unreachable; try direct browser LLM next
    }

    // 2. Direct Browser LLM call (works even if backend server isn't running)
    try {
      const out = await callBrowserLLM({
        provider,
        apiKey: apiKey.trim(),
        systemPrompt: buildSystemPrompt(),
        history: historySnapshot,
        prompt: clean,
      });
      setActiveMode(out.mode);
      setMessages((prev) => [...prev, { sender: "agent", text: out.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "agent",
          text: `Could not reach live AI (${err.message}). Click the ⚙️ icon above to paste a free Google Gemini or Groq API key, or check your internet connection.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title="Open Smart Hub AI Assistant"
        style={{
          position: "fixed",
          bottom: "78px",
          right: "24px",
          zIndex: 9998,
          background: "linear-gradient(135deg, #2563EB, #7C3AED)",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "999px",
          padding: "12px 18px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontWeight: 700,
          fontSize: "13px",
          boxShadow: "0 10px 25px rgba(37, 99, 235, 0.35)",
          cursor: "pointer",
        }}
      >
        <Sparkles className="w-4 h-4" />
        <span>AI Assistant</span>
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "134px",
            right: "24px",
            width: "365px",
            maxWidth: "calc(100vw - 32px)",
            height: "500px",
            maxHeight: "calc(100vh - 160px)",
            background: "#FFFFFF",
            borderRadius: "20px",
            border: "1px solid #E2E8F0",
            boxShadow: "0 20px 45px rgba(15, 23, 42, 0.18)",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #1E40AF, #6D28D9)",
              color: "#fff",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Bot className="w-5 h-5" />
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700 }}>Smart Hub AI</div>
                <div style={{ fontSize: "10px", opacity: 0.85 }}>{activeMode}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                title="Configure Gemini / Groq API Key (Optional)"
                onClick={() => setShowKeyConfig((v) => !v)}
                style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer" }}
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Clear Conversation"
                onClick={() => setMessages([initialGreeting])}
                style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer" }}
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showKeyConfig && (
            <form onSubmit={handleSaveKey} style={{ padding: "12px", background: "#EFF6FF", borderBottom: "1px solid #BFDBFE", display: "grid", gap: "8px", fontSize: "11px" }}>
              <div style={{ fontWeight: 700, color: "#1E3A8A" }}>Optional: Use Your Own Free API Key (Gemini / Groq)</div>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: "8px", border: "1px solid #CBD5E1", background: "#fff" }}
              >
                <option value="gemini">Google Gemini (aistudio.google.com)</option>
                <option value="groq">Groq Llama 3.3 (console.groq.com)</option>
              </select>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste API key (leave empty for free built-in AI)"
                style={{ padding: "6px 8px", borderRadius: "8px", border: "1px solid #CBD5E1", background: "#fff" }}
              />
              <button type="submit" style={{ padding: "6px", borderRadius: "8px", border: "none", background: "#2563EB", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                Save Key
              </button>
            </form>
          )}

          <div style={{ flex: 1, overflowY: "auto", padding: "12px", display: "flex", flexDirection: "column", gap: "10px", background: "#F8FAFC" }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === "user" ? "flex-end" : "flex-start",
                  background: m.sender === "user" ? "#2563EB" : "#FFFFFF",
                  color: m.sender === "user" ? "#FFFFFF" : "#1E293B",
                  border: m.sender === "user" ? "none" : "1px solid #E2E8F0",
                  padding: "9px 12px",
                  borderRadius: "12px",
                  fontSize: "12.5px",
                  lineHeight: 1.5,
                  maxWidth: "88%",
                  whiteSpace: "pre-wrap",
                }}
              >
                {m.text}
              </div>
            ))}
            {loading && <div style={{ fontSize: "11px", color: "#64748B" }}>Thinking...</div>}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            style={{ display: "flex", padding: "10px", borderTop: "1px solid #E2E8F0", gap: "8px", background: "#fff" }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything naturally..."
              style={{
                flex: 1,
                fontSize: "12.5px",
                padding: "9px 12px",
                borderRadius: "10px",
                border: "1px solid #CBD5E1",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#2563EB",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "0 14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default AIAgentWidget;
