import "server-only";
import OpenAI from "openai";
import { Preferences, ScheduleBlock, Task } from "@/lib/types";

function getClient() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

export async function generateTasksAndSchedule(
  freeText: string,
  preferences?: Preferences
): Promise<{ tasks: Task[]; schedule: ScheduleBlock[] }> {
  const fallback = () => {
    const task: Task = {
      id: crypto.randomUUID(),
      title: freeText.slice(0, 64) || "Tarea",
      description: null,
      status: "pending",
      estimatedMinutes: 30,
      priority: 1,
      createdAtISO: new Date().toISOString(),
    } as Task;
    const now = new Date();
    const end = new Date(now.getTime() + 30 * 60000);
    const block: ScheduleBlock = {
      id: crypto.randomUUID(),
      title: task.title,
      startISO: now.toISOString(),
      endISO: end.toISOString(),
      source: "ai",
    };
    return { tasks: [task], schedule: [block] };
  };

  const client = getClient();
  if (!client) return fallback();

  try {
    const system = `Eres un asistente que responde SOLO en JSON. Responde dos arreglos: tasks y schedule.`;
    const prompt = `Texto: ${freeText}\nPreferencias: ${JSON.stringify(
      preferences || { timezone: "UTC", activeHours: { start: "09:00", end: "18:00" } }
    )}`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.2,
    });

    const content = response.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(content);
    return { tasks: parsed.tasks || [], schedule: parsed.schedule || [] };
  } catch {
    return fallback();
  }
}

export async function agentReply(
  message: string,
  snapshot: { tasks: Task[]; schedule: ScheduleBlock[]; preferences: Preferences }
) {
  const client = getClient();
  const system = `Eres un asistente experto en calendarización y priorización. Solo respondes sobre organizar, priorizar y programar tareas del usuario usando los datos provistos. Si falta información, pregunta de forma breve. Rechaza amablemente temas fuera de alcance.`;
  const banned = ["medico", "salud", "finanzas", "politica", "legal", "programar"]; // simple guardrail
  if (banned.some((w) => message.toLowerCase().includes(w))) {
    return { reply: "Solo puedo ayudar con calendarización y priorización usando tus tareas y horarios." };
  }
  if (!client) return { reply: "(Modo sin IA) Sugerencia: toma la tarea de mayor prioridad por 30 min." };

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: `Datos: ${JSON.stringify(snapshot)}\nPregunta: ${message}` },
      ],
      temperature: 0.2,
    });
    const reply = response.choices?.[0]?.message?.content || "";
    return { reply };
  } catch {
    return { reply: "No pude conectar con el servicio de IA. Usa el modo manual por ahora." };
  }
}
