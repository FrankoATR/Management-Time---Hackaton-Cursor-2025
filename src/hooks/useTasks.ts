"use client";
import { useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS, safeGet, safeSet } from "@/lib/storage";
import { Task } from "@/lib/types";

function createId() { return Math.random().toString(36).slice(2, 10); }

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTasks(safeGet<Task[]>(STORAGE_KEYS.tasks, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    safeSet(STORAGE_KEYS.tasks, tasks);
  }, [tasks, hydrated]);

  function add(title: string, estimatedMinutes: number | null = null, priority: 0|1|2|3 = 0) {
    const now = new Date().toISOString();
    setTasks((t) => [{
      id: createId(), title, description: null, status: "pending", estimatedMinutes, priority, createdAtISO: now,
    }, ...t]);
  }
  function toggle(id: string) { setTasks((t) => t.map(x => x.id === id ? { ...x, status: x.status === "done" ? "pending" : "done" } : x)); }
  function remove(id: string) { setTasks((t) => t.filter(x => x.id !== id)); }
  function update(id: string, patch: Partial<Omit<Task, "id"|"createdAtISO">>) { setTasks((t) => t.map(x => x.id === id ? { ...x, ...patch } : x)); }

  const byDate = useMemo(() => {
    const groups: Record<string, Task[]> = {};
    for (const t of tasks) {
      const d = t.createdAtISO.slice(0, 10);
      if (!groups[d]) groups[d] = [];
      groups[d].push(t);
    }
    return groups;
  }, [tasks]);

  return { tasks, add, toggle, remove, update, byDate };
}
