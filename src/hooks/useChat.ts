"use client";
import { useEffect, useState } from "react";
import { STORAGE_KEYS, safeGet, safeSet } from "@/lib/storage";
import { ChatMessage, Snapshot } from "@/lib/types";

function createId() { return Math.random().toString(36).slice(2, 10); }

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { setMessages(safeGet<ChatMessage[]>(STORAGE_KEYS.chatHistory, [])); }, []);
  useEffect(() => { safeSet(STORAGE_KEYS.chatHistory, messages); }, [messages]);

  async function send(message: string, snapshot: Snapshot) {
    const userMsg: ChatMessage = { id: createId(), role: "user", content: message, createdAtISO: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, snapshot }),
      });
      const data = await res.json();
      const assistant: ChatMessage = { id: createId(), role: "assistant", content: data.reply || "", createdAtISO: new Date().toISOString() };
      setMessages((m) => [...m, assistant]);
    } finally {
      setLoading(false);
    }
  }

  return { messages, loading, send };
}
