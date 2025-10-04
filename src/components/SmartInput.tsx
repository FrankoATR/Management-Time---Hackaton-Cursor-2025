"use client";
import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { useSchedule } from "@/hooks/useSchedule";
import { usePreferences } from "@/hooks/usePreferences";

type AiTask = { title?: string; estimatedMinutes?: number; priority?: 0|1|2|3 };
type AiBlock = { title?: string; startISO: string; endISO: string };

export function SmartInput() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const { add } = useTasks();
  const { clear, addBlock } = useSchedule();
  const { prefs } = usePreferences();

  async function onGenerate() {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ freeText: text.trim(), preferences: prefs }),
      });
      const data = await res.json();
      if (Array.isArray(data.tasks)) (data.tasks as AiTask[]).forEach((t) => {
        const title = String(t.title || "Tarea");
        const est = typeof t.estimatedMinutes === "number" ? t.estimatedMinutes : 30;
        const pr = (t.priority ?? 1) as 0|1|2|3;
        add(title, est, pr);
      });
      if (Array.isArray(data.schedule)) {
        clear();
        (data.schedule as AiBlock[]).forEach((b) => addBlock(String(b.title || "Bloque"), String(b.startISO), String(b.endISO), "ai"));
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-black/20 shadow-sm">
      <label className="block text-sm font-medium mb-2">Smart Input</label>
      <textarea className="w-full h-28 p-3 rounded bg-transparent border border-black/10 dark:border-white/10 text-sm" value={text} onChange={(e) => setText(e.target.value)} placeholder="Pega aquí tu plan del día" />
      <div className="mt-2 flex gap-2">
        <button onClick={onGenerate} disabled={loading} className="rounded px-4 py-2 bg-[#6E59F5] text-white text-sm disabled:opacity-60">{loading ? "Generando..." : "Generar"}</button>
      </div>
    </div>
  );
}
