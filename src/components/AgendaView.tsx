"use client";
import { useSchedule } from "@/hooks/useSchedule";

export function AgendaView() {
  const { schedule, removeBlock } = useSchedule();
  return (
    <div className="rounded border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-black/20 shadow-sm">
      <div className="text-sm font-medium mb-2">Agenda / Timeline</div>
      <ul className="space-y-2">
        {schedule.map((b) => (
          <li key={b.id} className="text-sm flex items-center gap-2">
            <span className="font-mono opacity-70">{new Date(b.startISO).toLocaleTimeString()} - {new Date(b.endISO).toLocaleTimeString()}</span>
            <span>{b.title}</span>
            <span className="text-xs opacity-60">[{b.source}]</span>
            <button onClick={() => removeBlock(b.id)} className="ml-auto text-xs px-2 py-1 rounded border border-black/10 dark:border-white/10">Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
