"use client";
import { useMemo, useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { DateFilters, DateRange } from "@/components/DateFilters";

function withinRange(createdAtISO: string, range: DateRange) {
  const created = new Date(createdAtISO);
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfYesterday = new Date(startOfToday.getTime() - 86400000);
  const startOfWeek = new Date(startOfToday.getTime() - 6 * 86400000);
  switch (range) {
    case "today": return created >= startOfToday;
    case "yesterday": return created >= startOfYesterday && created < startOfToday;
    case "week": return created >= startOfWeek;
    default: return true;
  }
}

export function TodoList() {
  const { tasks, add, toggle, remove, update } = useTasks();
  const [title, setTitle] = useState("");
  const [range, setRange] = useState<DateRange>("today");
  const [status, setStatus] = useState<"all"|"pending"|"done">("all");
  const [priority, setPriority] = useState<"all"|0|1|2|3>("all");

  const filtered = useMemo(() => tasks.filter(t => withinRange(t.createdAtISO, range)
    && (status === "all" || t.status === status)
    && (priority === "all" || t.priority === priority)
  ), [tasks, range, status, priority]);

  function onAdd() {
    if (!title.trim()) return;
    add(title.trim(), 30, 1);
    setTitle("");
  }

  return (
    <div className="rounded border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-black/20 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <input className="flex-1 px-3 py-2 rounded bg-transparent border border-black/10 dark:border-white/10 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nueva tarea" />
        <button onClick={onAdd} className="rounded px-4 py-2 bg-[#22C55E] text-white text-sm">Agregar</button>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <DateFilters value={range} onChange={setRange} />
        <select className="text-xs px-2 py-1 rounded bg-transparent border border-black/10 dark:border-white/10" value={status} onChange={(e)=>setStatus(e.target.value as any)}>
          <option value="all">estado: all</option>
          <option value="pending">estado: pending</option>
          <option value="done">estado: done</option>
        </select>
        <select className="text-xs px-2 py-1 rounded bg-transparent border border-black/10 dark:border-white/10" value={String(priority)} onChange={(e)=>setPriority(e.target.value === "all" ? "all" : Number(e.target.value) as any)}>
          <option value="all">prioridad: all</option>
          <option value="0">P0</option>
          <option value="1">P1</option>
          <option value="2">P2</option>
          <option value="3">P3</option>
        </select>
      </div>
      <ul className="space-y-2">
        {filtered.map((t) => (
          <li key={t.id} className="grid grid-cols-[1fr_90px_80px_1fr] items-center gap-2 text-sm">
            <input className="px-2 py-1 rounded bg-transparent border border-black/10 dark:border-white/10" value={t.title} onChange={(e)=>update(t.id, { title: e.target.value })} />
            <input className="px-2 py-1 rounded bg-transparent border border-black/10 dark:border-white/10" value={t.estimatedMinutes ?? 30} onChange={(e)=>update(t.id, { estimatedMinutes: Number(e.target.value) })} />
            <select className="px-2 py-1 rounded bg-transparent border border-black/10 dark:border-white/10" value={t.priority} onChange={(e)=>update(t.id, { priority: Number(e.target.value) as any })}>
              <option value={0}>P0</option>
              <option value={1}>P1</option>
              <option value={2}>P2</option>
              <option value={3}>P3</option>
            </select>
            <div className="flex gap-2 justify-self-end">
              <button onClick={()=>toggle(t.id)} className="px-2 py-1 rounded border border-black/10 dark:border-white/10">{t.status === "done" ? "Reabrir" : "Hecho"}</button>
              <button onClick={()=>remove(t.id)} className="px-2 py-1 rounded border border-red-500 text-red-600">Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
