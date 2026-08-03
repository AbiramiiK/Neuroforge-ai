import { useState } from "react";
import { sendMessage } from "../services/chatService";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!prompt.trim()) return;

    const userMessage = {
      sender: "user",
      text: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentPrompt = prompt;
    setPrompt("");
    setLoading(true);

    try {
      const reply = await sendMessage(currentPrompt);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Unable to connect to backend.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="flex flex-col h-full p-6 text-white">

      <h1 className="text-3xl font-bold mb-6">
        NeuroForge AI
      </h1>

      <div className="flex-1 overflow-auto border border-slate-700 rounded-xl bg-slate-900 p-4">

        {messages.length === 0 && (
          <p className="text-slate-400">
            Start a conversation...
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-xl rounded-xl px-4 py-3 ${
                msg.sender === "user"
                  ? "bg-cyan-600"
                  : "bg-slate-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-slate-400">
            🤖 Thinking...
          </p>
        )}

      </div>

      <div className="flex gap-3 mt-5">

        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything..."
          className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-4 py-3"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button
          onClick={handleSend}
          className="bg-cyan-600 px-6 rounded-xl hover:bg-cyan-700"
        >
          Send
        </button>

      </div>

    </div>
  );
}