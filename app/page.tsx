"use client";

import { useState } from "react";

type Message = {
  role: "user" | "bot";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hey, I’m your chatbot. Ask me anything." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    const currentInput = input;

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: currentInput }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "bot", content: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "Error connecting to AI." },
      ]);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex justify-center px-4 py-10">
      <div className="w-full max-w-3xl flex flex-col h-[90vh] border border-zinc-800 rounded-2xl bg-zinc-950">
        <div className="p-4 border-b border-zinc-800">
          <h1 className="text-2xl font-bold">My Chatbot</h1>
          <p className="text-sm text-zinc-400">Online AI assistant</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.role === "user"
                  ? "ml-auto bg-white text-black"
                  : "bg-zinc-800 text-white"
              }`}
            >
              {msg.content}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-zinc-800 flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 rounded-xl bg-zinc-900 border border-zinc-700 px-4 py-3 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button
            onClick={sendMessage}
            className="px-5 py-3 rounded-xl bg-white text-black font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}