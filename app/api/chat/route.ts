import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_OPENROUTER_MODEL,
  extractAssistantReply,
  sanitizeHistory,
  systemPrompt,
} from "@/lib/chatbot-config";

export const runtime = "nodejs";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "anonymous";
  }

  return "anonymous";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  current.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Server configuration error: missing OPENROUTER_API_KEY." },
      { status: 500 },
    );
  }

  const clientKey = getClientKey(request);

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        error:
          "Too many messages in a short period. Please wait a moment and try again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const message =
    body && typeof body === "object" && "message" in body && typeof body.message === "string"
      ? body.message.trim()
      : "";

  if (!message) {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }

  if (message.length > 2000) {
    return NextResponse.json(
      { error: "Please keep messages under 2000 characters." },
      { status: 400 },
    );
  }

  const history =
    body && typeof body === "object" && "history" in body
      ? sanitizeHistory(body.history)
      : [];

  try {
    const upstreamResponse = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer":
          process.env.OPENROUTER_SITE_URL || "https://haven-care.vercel.app",
        "X-OpenRouter-Title":
          process.env.OPENROUTER_SITE_NAME || "Haven Care Assistant",
      },
      body: JSON.stringify({
        model: DEFAULT_OPENROUTER_MODEL,
        temperature: 0.5,
        max_tokens: 320,
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          ...history,
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const payload = (await upstreamResponse.json()) as unknown;

    if (!upstreamResponse.ok) {
      const errorMessage =
        payload &&
        typeof payload === "object" &&
        "error" in payload &&
        payload.error &&
        typeof payload.error === "object" &&
        "message" in payload.error &&
        typeof payload.error.message === "string"
          ? payload.error.message
          : "OpenRouter request failed.";

      return NextResponse.json(
        { error: `Chat service error: ${errorMessage}` },
        { status: upstreamResponse.status },
      );
    }

    const reply = extractAssistantReply(payload);

    if (!reply) {
      return NextResponse.json(
        { error: "The chat service returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      {
        error:
          "The assistant is temporarily unavailable. Please try again in a moment or reach out to your care team for urgent support.",
      },
      { status: 500 },
    );
  }
}
