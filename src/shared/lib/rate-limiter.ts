import { NextResponse } from "next/server";

const store = new Map<string, { count: number; resetAt: number }>();

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

export function checkRateLimit(key: string, maxRequests = MAX_REQUESTS): { ok: boolean } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }

  if (entry.count >= maxRequests) {
    return { ok: false };
  }

  entry.count++;
  return { ok: true };
}

export function rateLimitResponse() {
  return NextResponse.json({ error: "Too many requests" }, { status: 429 });
}
