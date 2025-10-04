import { NextRequest, NextResponse } from "next/server";
import { AgentRequestSchema } from "@/lib/validators";
import { agentReply } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = AgentRequestSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const { message, snapshot } = parsed.data;
    const result = await agentReply(message, snapshot);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
