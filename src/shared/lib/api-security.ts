import { NextResponse } from "next/server";

export function validateOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export function withApiSecurity(
  handler: () => Promise<NextResponse>,
): Promise<NextResponse> {
  return handler().catch((err) => {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  });
}
