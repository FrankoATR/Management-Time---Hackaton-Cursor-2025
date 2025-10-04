"use client";
import { useChat } from "@/hooks/useChat";
import { useTasks } from "@/hooks/useTasks";
import { useSchedule } from "@/hooks/useSchedule";
import { usePreferences } from "@/hooks/usePreferences";
import { useState } from "react";

export function AgentChat() {
  const { messages, loading, send } = useChat();
  const { tasks } = useTasks();
  const { schedule } = useSchedule();
  const { prefs } = usePreferences();
  const [input, setInput] = useState("");

  async function onSend() {
    if (!input.trim()) return;
    await send(input.trim(), { tasks, schedule, preferences: prefs });
    setInput("");
  }

  return (
    <div className="rounded border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-black/20 shadow-sm h-full flex flex-col">
      <div className="text-sm font-medium mb-2">Agente</div>
      <div className="flex-1 overflow-auto space-y-2">
        {messages.map((m) => (
          <div key={m.id} className={`text-sm p-2 rounded ${m.role === "user" ? "bg-black/5 dark:bg-white/10" : "bg-[#6E59F5]/10"}`}>{m.content}</div>
        ))}
        {loading && <div className="text-xs opacity-70">pensando...</div>}
      </div>
      <div className="mt-2 flex gap-2">
        <input className="flex-1 px-3 py-2 rounded bg-transparent border border-black/10 dark:border-white/10 text-sm" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Pregunta sobre tu planificación" />
        <button onClick={onSend} className="rounded px-4 py-2 bg-[#6E59F5] text-white text-sm">Enviar</button>
      </div>
    </div>
  );
}
