import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { COMPANY, ENQUIRY_OPTIONS } from "@/data/company";

const RATE_LIMIT_WINDOW_MS = 30_000;
const PHONE_REGEX = /^[+\d][\d\s-]{7,14}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const globalForRateLimit = globalThis as typeof globalThis & {
  __contactRateLimitMap?: Map<string, number>;
};

const rateLimitMap =
  globalForRateLimit.__contactRateLimitMap ?? new Map<string, number>();
globalForRateLimit.__contactRateLimitMap = rateLimitMap;

interface ContactPayload {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  enquiry?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
}

type FieldErrors = Partial<
  Record<
    "name" | "company" | "email" | "phone" | "enquiry" | "message" | "consent",
    string
  >
>;

/** Strip CR/LF/NUL characters to prevent SMTP header injection. */
function sanitizeHeaderField(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

function sanitizeMessage(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneRateLimitMap(now: number) {
  if (rateLimitMap.size <= 500) return;
  for (const [ip, timestamp] of rateLimitMap.entries()) {
    if (now - timestamp >= RATE_LIMIT_WINDOW_MS) {
      rateLimitMap.delete(ip);
    }
  }
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // Honeypot check: return success silently for bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Thanks" }, { status: 200 });
  }

  // Per-IP in-memory rate limiting (1 submission per 30 seconds)
  const now = Date.now();
  const clientIp = getClientIp(request);
  const lastSubmission = rateLimitMap.get(clientIp);
  if (lastSubmission && now - lastSubmission < RATE_LIMIT_WINDOW_MS) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please wait a moment before sending again.",
      },
      { status: 429 }
    );
  }

  const name = sanitizeHeaderField(body.name);
  const company = sanitizeHeaderField(body.company);
  const email = sanitizeHeaderField(body.email);
  const phone = sanitizeHeaderField(body.phone);
  const enquiry = sanitizeHeaderField(body.enquiry);
  const message = sanitizeMessage(body.message);
  const consent = body.consent === true;

  const errors: FieldErrors = {};

  if (name.length < 2 || name.length > 120) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (company.length > 160) {
    errors.company = "Company / firm name must be 160 characters or fewer.";
  }

  if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (
    !enquiry ||
    !(ENQUIRY_OPTIONS as readonly string[]).includes(enquiry)
  ) {
    errors.enquiry = "Please select an enquiry type.";
  }

  if (message.length < 10 || message.length > 5000) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  if (!consent) {
    errors.consent =
      "Please consent to our Privacy Policy so we can process your enquiry.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 422 }
    );
  }

  pruneRateLimitMap(now);
  rateLimitMap.set(clientIp, now);

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const isSmtpConfigured = Boolean(smtpHost && smtpUser && smtpPass);

  if (!isSmtpConfigured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact-api] Development mode enquiry:", {
        name,
        company: company || null,
        email,
        phone: phone || null,
        enquiry,
        message,
        consent,
        receivedAt: new Date(now).toISOString(),
      });
      return NextResponse.json(
        {
          ok: true,
          devMode: true,
          message:
            "Enquiry logged in development mode (configure SMTP_* in .env.local for live email delivery).",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { ok: false, message: "Mail server not configured." },
      { status: 500 }
    );
  }

  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
  const toAddress =
    process.env.CONTACT_TO?.trim() ||
    process.env.CONTACT_TO_EMAIL?.trim() ||
    COMPANY.email;
  const fromEnv = process.env.SMTP_FROM?.trim() || smtpUser!;
  const safeFrom = fromEnv.includes("<")
    ? fromEnv
    : `"${COMPANY.name}" <${fromEnv}>`;
  const safeReplyToName = name.replace(/"/g, "");

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const textBody = [
      `New enquiry from ${COMPANY.name} website`,
      "",
      `Name: ${name}`,
      `Company / Clinic / Firm: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Enquiry Type: ${enquiry}`,
      `DPDP Privacy Consent: Confirmed`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0f2239; line-height: 1.6;">
        <h2 style="color: #2d7990; margin-bottom: 12px;">New Website Enquiry</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Name:</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Company / Clinic / Firm:</td><td style="padding: 6px 0;">${escapeHtml(company || "Not provided")}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Email:</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Phone:</td><td style="padding: 6px 0;">${escapeHtml(phone || "Not provided")}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Enquiry Type:</td><td style="padding: 6px 0;">${escapeHtml(enquiry)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">DPDP Privacy Consent:</td><td style="padding: 6px 0;">Confirmed</td></tr>
        </table>
        <hr style="border: 0; border-top: 1px solid #d5e6ee; margin: 16px 0;" />
        <p style="font-weight: bold; margin-bottom: 6px;">Message:</p>
        <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      </div>
    `;

    await transporter.sendMail({
      from: safeFrom,
      to: toAddress,
      replyTo: `"${safeReplyToName}" <${email}>`,
      subject: `[${COMPANY.name}] ${enquiry} — ${name}`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you for contacting ${COMPANY.name}. ${COMPANY.responseSla}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[contact-api] Failed to send email:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to send your enquiry right now. Please try again later or email us directly.",
      },
      { status: 500 }
    );
  }
}
