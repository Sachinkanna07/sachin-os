import { NextResponse } from "next/server";
import { z } from "zod";
import { profile } from "@/data/profile";

const HEADER_CONTROL_CHARS_RE = /[\r\n\x00-\x1f\x7f]/;
const MESSAGE_DISALLOWED_CONTROL_CHARS_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/;

const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters and line breaks are not allowed in name."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters are not allowed in email."
    ),
  inquiryType: z
    .string()
    .trim()
    .min(2, "Please specify an inquiry topic.")
    .max(100, "Inquiry topic must be 100 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters and line breaks are not allowed in inquiry topic."
    ),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer.")
    .refine(
      (value) => !MESSAGE_DISALLOWED_CONTROL_CHARS_RE.test(value),
      "Disallowed control characters are not allowed in message."
    ),
  companyWebsite: z.string().max(200).optional().default(""),
});

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRateLimitStore = new Map<string, RateLimitEntry>();

function sanitizeIpCandidate(value: string | null | undefined): string | null {
  const candidate = value?.trim();
  if (!candidate || candidate.length > 64) return null;
  // Accept standard IPv4/IPv6 characters only so malformed strings cannot pollute keys.
  if (!/^[a-fA-F0-9.:]+$/.test(candidate)) return null;
  return candidate;
}

function getClientIp(request: Request): string {
  // On Vercel, x-vercel-forwarded-for is set/overwritten by Vercel Edge and cannot be forged by clients.
  // Never rotate across arbitrary client-spoofable fallback headers alongside each other.
  if (process.env.VERCEL) {
    const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
    if (vercelForwarded) {
      const parts = vercelForwarded.split(",");
      const edgeIp = sanitizeIpCandidate(parts[parts.length - 1]);
      if (edgeIp) return `vercel:${edgeIp}`;
    }
    const realIp = sanitizeIpCandidate(request.headers.get("x-real-ip"));
    if (realIp) return `vercel-real:${realIp}`;
    return "vercel:headerless-client";
  }

  // Only trust a single configured reverse-proxy header when explicitly enabled off-Vercel.
  if (process.env.TRUST_PROXY_HEADERS === "1") {
    const realIp = sanitizeIpCandidate(request.headers.get("x-real-ip"));
    if (realIp) return `proxy:${realIp}`;
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) {
      const parts = forwarded.split(",");
      const last = sanitizeIpCandidate(parts[parts.length - 1]);
      if (last) return `proxy:${last}`;
    }
  }

  // Off-Vercel standalone Node/local runtime: ignore client-supplied forwarding headers so
  // rotating x-real-ip / cf-connecting-ip / x-vercel-forwarded-for cannot bypass rate limits.
  return "direct-client";
}

const MAX_RATE_LIMIT_ENTRIES = 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ipRateLimitStore.size > 250) {
    for (const [key, entry] of ipRateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        ipRateLimitStore.delete(key);
      }
    }
  }
  while (ipRateLimitStore.size >= MAX_RATE_LIMIT_ENTRIES) {
    const oldestKey = ipRateLimitStore.keys().next().value;
    if (!oldestKey) break;
    ipRateLimitStore.delete(oldestKey);
  }

  const current = ipRateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    ipRateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\x00-\x1f\x7f]+/g, " ").trim();
}

export async function GET() {
  const relayConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
  return NextResponse.json(
    {
      ok: true,
      relayConfigured,
      mode: relayConfigured ? "resend" : "mailto-fallback",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > 16384) {
    return NextResponse.json(
      { accepted: false, error: "Request payload exceeds allowed size limit." },
      { status: 413 }
    );
  }

  const clientIp = getClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        accepted: false,
        error: "Rate limit exceeded. Please wait before sending another inquiry.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    const rawText = await request.text();
    if (rawText.length > 16384) {
      return NextResponse.json(
        { accepted: false, error: "Request payload exceeds allowed size limit." },
        { status: 413 }
      );
    }
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { accepted: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        accepted: false,
        error: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, inquiryType, message, companyWebsite } = parsed.data;

  // Reject automated submissions that populate the hidden honeypot field
  if (companyWebsite.trim().length > 0) {
    return NextResponse.json(
      { accepted: false, error: "Submission could not be accepted." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return NextResponse.json({
      accepted: true,
      deliveredVia: "mailto-fallback",
      message:
        "Validated via server API; no outbound SMTP/Resend relay is configured in this deployment, please complete delivery via your email client.",
    });
  }

  try {
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "SACHIN.OS Contact <onboarding@resend.dev>";
    const toAddress =
      process.env.CONTACT_TO_EMAIL?.trim() || profile.contact.email;

    const safeName = stripControlChars(name);
    const safeInquiryType = stripControlChars(inquiryType);
    const safeEmail = stripControlChars(email);

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toAddress],
        reply_to: safeEmail,
        subject: `[SACHIN.OS] ${safeInquiryType} — ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${safeEmail}\nInquiry Type: ${safeInquiryType}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          accepted: true,
          deliveredVia: "mailto-fallback",
          message:
            "Validated via server API, but the outbound relay was unavailable; please complete delivery via your email client.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      accepted: true,
      deliveredVia: "resend",
      message: "Inquiry validated and delivered via configured email relay.",
    });
  } catch {
    return NextResponse.json(
      {
        accepted: true,
        deliveredVia: "mailto-fallback",
        message:
          "Validated via server API, but the outbound relay could not be reached; please complete delivery via your email client.",
      },
      { status: 200 }
    );
  }
}
