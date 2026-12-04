import { SITE } from "@/lib/site";
import {
  INTENTS,
  normalizeIndianMobile,
  validateEnquiry,
  type EnquiryInput,
  type Intent,
} from "@/lib/validation";

/**
 * Receives the enquiry form, validates it again on the server, and forwards
 * it to the Google Apps Script web app, which appends a row to the Google
 * Sheet and emails the sales team. The script URL stays server-side.
 *
 * Env:
 *   GOOGLE_SCRIPT_URL   the Apps Script web-app URL ending in /exec
 *   GAS_SHARED_SECRET   must match SHARED_SECRET in the script's properties
 */

const MIN_FILL_MS = 1500; // faster than this is a bot
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const recent = new Map<string, number[]>();

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const CALL_US = `Call us on ${SITE.phones[0].display} instead.`;

function rateLimited(key: string, now: number) {
  const hits = (recent.get(key) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear(); // keep memory bounded on long-lived servers
  return hits.length > RATE_LIMIT.max;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 10_000) {
      return Response.json({ ok: false, message: "That request was too large." }, { status: 413 });
    }
    body = JSON.parse(raw) as Record<string, unknown>;
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return Response.json({ ok: false, message: "We couldn't read the form. Refresh the page and try again." }, { status: 400 });
  }

  // Bots fill the hidden field or submit instantly. Report success so they don't retry.
  const elapsed = Number(body.elapsedMs);
  if (text(body.company, 200) || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
    return Response.json({ ok: true });
  }

  const input: EnquiryInput = {
    name: text(body.name, 80).replace(/\s+/g, " "),
    phone: text(body.phone, 20),
    email: text(body.email, 120),
    configuration: text(body.configuration, 40),
    message: text(body.message, 1000),
    consent: body.consent === true,
  };
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors, message: "Check the highlighted fields and try again." }, { status: 422 });
  }

  const now = Date.now();
  const phone = normalizeIndianMobile(input.phone);
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(`${ip}:${phone}`, now)) {
    return Response.json(
      { ok: false, message: `We've already received your details and will call you soon. ${CALL_US}` },
      { status: 429 },
    );
  }

  const intent: Intent = (INTENTS as readonly string[]).includes(body.intent as string) ? (body.intent as Intent) : "general";
  const userAgent = request.headers.get("user-agent") ?? "";

  const lead = {
    submittedAt: new Date(now).toISOString(),
    name: input.name,
    phone: `+91${phone}`,
    email: input.email,
    configuration: input.configuration,
    message: input.message,
    intent,
    source: text(body.source, 60),
    context: text(body.context, 160),
    page: text(body.page, 300),
    landingPage: text(body.landingPage, 300),
    referrer: text(body.referrer, 300),
    utm_source: text(body.utm_source, 200),
    utm_medium: text(body.utm_medium, 200),
    utm_campaign: text(body.utm_campaign, 200),
    utm_term: text(body.utm_term, 200),
    utm_content: text(body.utm_content, 200),
    gclid: text(body.gclid, 200),
    fbclid: text(body.fbclid, 200),
    device: /Mobi|Android|iPhone/i.test(userAgent) ? "Mobile" : "Desktop",
    consent: "Yes",
  };

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[enquiry] GOOGLE_SCRIPT_URL is not set, so this lead was only logged:\n", lead);
      return Response.json({ ok: true });
    }
    console.error("[enquiry] GOOGLE_SCRIPT_URL is not set; lead not saved.");
    return Response.json({ ok: false, message: `Our enquiry form is unavailable right now. ${CALL_US}` }, { status: 503 });
  }

  try {
    // Apps Script answers POST with a redirect to the result; fetch follows it.
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, secret: process.env.GAS_SHARED_SECRET ?? "" }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const reply = await response.text();
    let result: { ok?: boolean; error?: string } | null = null;
    try {
      result = JSON.parse(reply);
    } catch {
      // Apps Script returns an HTML page when the deployment isn't public or the URL is wrong.
    }
    if (!response.ok || !result?.ok) {
      throw new Error(`Apps Script replied ${response.status}: ${result?.error ?? reply.slice(0, 200)}`);
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[enquiry] Could not forward lead to Google Apps Script:", error);
    return Response.json(
      { ok: false, message: `We couldn't send your details just now. Try again in a minute, or ${CALL_US.charAt(0).toLowerCase()}${CALL_US.slice(1)}` },
      { status: 502 },
    );
  }
}
