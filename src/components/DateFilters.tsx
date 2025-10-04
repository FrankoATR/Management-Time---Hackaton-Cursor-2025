"use client";

export type DateRange = "today" | "yesterday" | "week" | "all";

export function DateFilters({ value, onChange }: { value: DateRange; onChange: (v: DateRange) => void }) {
  const options: DateRange[] = ["today", "yesterday", "week", "all"];
  return (
    <div className="flex gap-2 text-xs">
      {options.map((opt) => (
        <button key={opt} onClick={() => onChange(opt)} className={`px-2 py-1 rounded border ${value === opt ? "bg-[#6E59F5] text-white border-transparent" : "border-black/10 dark:border-white/10"}`}>{opt}</button>
      ))}
    </div>
  );
}
