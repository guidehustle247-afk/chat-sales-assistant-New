import { NextRequest, NextResponse } from "next/server";
import { generateRequestSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import { generateJSON } from "@/lib/llmClient";
import { buildStatusPrompt } from "@/lib/prompts/status";
import { buildRepliesPrompt } from "@/lib/prompts/replies";
import { buildFollowupsPrompt } from "@/lib/prompts/followups";
import { buildBroadcastPrompt } from "@/lib/prompts/broadcast";
import type {
  StatusResult,
  RepliesResult,
  FollowupsResult,
  BroadcastResult,
} from "@/lib/types";

function getClientIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  // Rate limit
  const ip = getClientIP(req);
  const { allowed, retryAfter } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait before trying again." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter ?? 60) },
      }
    );
  }

  // Parse body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON in request body." }, { status: 400 });
  }

  // Validate
  const parsed = generateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", details: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const request = parsed.data;

  try {
    switch (request.action) {
      case "status": {
        const prompt = buildStatusPrompt(request.inputs);
        const result = await generateJSON<StatusResult>(prompt);
        return NextResponse.json({ action: "status", result });
      }

      case "replies": {
        const prompt = buildRepliesPrompt(request.inputs, request.options.scenario);
        const result = await generateJSON<RepliesResult>(prompt);
        return NextResponse.json({ action: "replies", result });
      }

      case "followups": {
        const prompt = buildFollowupsPrompt(request.inputs, request.options.window);
        const result = await generateJSON<FollowupsResult>(prompt);
        return NextResponse.json({ action: "followups", result });
      }

      case "broadcast": {
        const prompt = buildBroadcastPrompt(
          request.inputs,
          request.options.promoType,
          request.options.broadcastTone
        );
        const result = await generateJSON<BroadcastResult>(prompt);
        return NextResponse.json({ action: "broadcast", result });
      }

      default:
        return NextResponse.json({ error: "Unknown action." }, { status: 400 });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    console.error("[generate]", message);
    return NextResponse.json(
      { error: "Content generation failed. Please try again." },
      { status: 500 }
    );
  }
}
