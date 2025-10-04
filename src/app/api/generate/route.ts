import { NextRequest, NextResponse } from "next/server";
import { GenerateRequestSchema, GenerateResponseSchema } from "@/lib/validators";
import { generateTasksAndSchedule } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = GenerateRequestSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const { freeText, preferences } = parsed.data;
    const result = await generateTasksAndSchedule(freeText, preferences);

    const validated = GenerateResponseSchema.safeParse(result);
    if (!validated.success) return NextResponse.json({ error: "Invalid AI response" }, { status: 422 });

    return NextResponse.json(validated.data);
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
