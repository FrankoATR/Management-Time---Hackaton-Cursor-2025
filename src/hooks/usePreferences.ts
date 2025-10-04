"use client";
import { useEffect, useState } from "react";
import { STORAGE_KEYS, safeGet, safeSet } from "@/lib/storage";
import { Preferences } from "@/lib/types";

const defaultPrefs: Preferences = {
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  activeHours: { start: "09:00", end: "18:00" },
};

export function usePreferences() {
  const [prefs, setPrefs] = useState<Preferences>(defaultPrefs);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setPrefs(safeGet<Preferences>(STORAGE_KEYS.preferences, defaultPrefs)); setHydrated(true); }, []);
  useEffect(() => { if (!hydrated) return; safeSet(STORAGE_KEYS.preferences, prefs); }, [prefs, hydrated]);
  function update(partial: Partial<Preferences>) { setPrefs((p) => ({ ...p, ...partial })); }
  return { prefs, update };
}
