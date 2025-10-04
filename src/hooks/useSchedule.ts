"use client";
import { useEffect, useState } from "react";
import { STORAGE_KEYS, safeGet, safeSet } from "@/lib/storage";
import { ScheduleBlock } from "@/lib/types";

function createId() { return Math.random().toString(36).slice(2, 10); }

export function useSchedule() {
  const [schedule, setSchedule] = useState<ScheduleBlock[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setSchedule(safeGet<ScheduleBlock[]>(STORAGE_KEYS.schedule, [])); setHydrated(true); }, []);
  useEffect(() => { if (!hydrated) return; safeSet(STORAGE_KEYS.schedule, schedule); }, [schedule, hydrated]);

  function addBlock(title: string, startISO: string, endISO: string, source: "ai"|"manual" = "manual") {
    setSchedule((s) => [{ id: createId(), title, startISO, endISO, source }, ...s]);
  }
  function removeBlock(id: string) { setSchedule((s) => s.filter(b => b.id !== id)); }
  function clear() { setSchedule([]); }

  return { schedule, addBlock, removeBlock, clear };
}
