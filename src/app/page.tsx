"use client";
import { useState } from "react";
import { SmartInput } from "@/components/SmartInput";
import { AgendaView } from "@/components/AgendaView";
import { TodoList } from "@/components/TodoList";
import { AgentChat } from "@/components/AgentChat";
import { Toast } from "@/components/Toast";

const tabs = ["Smart Input", "Agenda", "Todo-list", "Agente"] as const;

type Tab = typeof tabs[number];

export default function SingleView() {
  const [tab, setTab] = useState<Tab>("Smart Input");

  return (
    <div className="grid gap-4">
      <nav className="flex gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-3 py-2 rounded border text-sm ${tab === t ? "bg-[#6E59F5] text-white border-transparent" : "border-black/10 dark:border-white/10"}`}>{t}</button>
        ))}
      </nav>
      {tab === "Smart Input" && <SmartInput />}
      {tab === "Agenda" && <AgendaView />}
      {tab === "Todo-list" && <TodoList />}
      {tab === "Agente" && <AgentChat />}
      <Toast />
    </div>
  );
}
