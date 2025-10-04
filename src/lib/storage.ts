const VERSION_KEY = "smartday.version";

export const STORAGE_KEYS = {
  tasks: "smartday.tasks",
  schedule: "smartday.schedule",
  preferences: "smartday.preferences",
  chatHistory: "smartday.chatHistory",
};

export function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSet<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function ensureVersion(targetVersion: number, migrate: (from: number) => void) {
  if (typeof window === "undefined") return;
  const current = Number(localStorage.getItem(VERSION_KEY) || "0");
  if (current < targetVersion) {
    migrate(current);
    localStorage.setItem(VERSION_KEY, String(targetVersion));
  }
}
