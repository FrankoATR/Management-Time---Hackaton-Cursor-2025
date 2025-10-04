export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: "pending" | "done";
  estimatedMinutes: number | null;
  priority: 0 | 1 | 2 | 3;
  createdAtISO: string;
};

export type ScheduleBlock = {
  id: string;
  title: string;
  startISO: string;
  endISO: string;
  source: "ai" | "manual";
};

export type Preferences = {
  timezone: string;
  activeHours: { start: string; end: string };
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAtISO: string;
};

export type Snapshot = {
  tasks: Task[];
  schedule: ScheduleBlock[];
  preferences: Preferences;
};
