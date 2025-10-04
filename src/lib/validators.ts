import { z } from "zod";

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  status: z.enum(["pending", "done"]),
  estimatedMinutes: z.number().int().positive().max(1440).nullable(),
  priority: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  createdAtISO: z.string(),
});

export const ScheduleBlockSchema = z.object({
  id: z.string(),
  title: z.string(),
  startISO: z.string(),
  endISO: z.string(),
  source: z.enum(["ai", "manual"]),
});

export const PreferencesSchema = z.object({
  timezone: z.string().default("UTC"),
  activeHours: z.object({ start: z.string(), end: z.string() }),
});

export const ChatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAtISO: z.string(),
});

export const GenerateRequestSchema = z.object({
  freeText: z.string().min(1),
  preferences: PreferencesSchema.optional(),
});

export const GenerateResponseSchema = z.object({
  tasks: z.array(TaskSchema),
  schedule: z.array(ScheduleBlockSchema),
});

export const AgentRequestSchema = z.object({
  message: z.string().min(1),
  snapshot: z.object({
    tasks: z.array(TaskSchema),
    schedule: z.array(ScheduleBlockSchema),
    preferences: PreferencesSchema,
  }),
});

export const AgentResponseSchema = z.object({
  reply: z.string(),
  suggestions: z.any().optional(),
});
