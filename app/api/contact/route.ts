import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Simple in-memory rate limit (per warm instance). Replace with durable store
// (Upstash/Redis) for production multi-instance deploys.
const hits = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.ts > WINDOW_MS) {
    hits.set(ip, { count: 1, ts: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  postcode?: string;
  serviceInterest?: string;
  packageTier?: string;
  message?: string;
  company?: string; // honeypot
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // honeypot: bots fill hidden "company" field
  if (body.company && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const errors: string[] = [];
  if (!body.name || body.name.trim().length < 2) errors.push("name");
  if (!body.email || !isEmail(body.email)) errors.push("email");
  if (!body.postcode || body.postcode.trim().length < 3) errors.push("postcode");

  if (errors.length) {
    return NextResponse.json(
      { error: `Please check: ${errors.join(", ")}.` },
      { status: 422 }
    );
  }

  // Delivery: wire to Resend / SMTP / Formspree / CRM webhook here.
  // Kept side-effect free so the build has no secret dependency.
  const lead = {
    name: body.name,
    email: body.email,
    phone: body.phone ?? "",
    postcode: body.postcode,
    serviceInterest: body.serviceInterest ?? "",
    packageTier: body.packageTier ?? "",
    message: body.message ?? "",
    receivedAt: new Date().toISOString(),
  };

  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.info("[contact] new lead", lead);
  }

  return NextResponse.json({ ok: true });
}
