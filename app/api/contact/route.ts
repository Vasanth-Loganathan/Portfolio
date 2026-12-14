// Contact form endpoint — sends the visitor's message to Vasanth via Resend.
// Needs RESEND_API_KEY: set it in Vercel → Settings → Environment Variables,
// and in .env.local for local dev (git-ignored).

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

/* ─── Rate Limiting (in-memory, resets on cold start) ──────────────────── */
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 hour
  const maxRequests = 3;

  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, []);
  }

  const timestamps = (rateLimitMap.get(ip) as number[]).filter(
    (t) => now - t < windowMs
  );
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);

  return timestamps.length > maxRequests;
}

/* ─── Input limits & HTML escaping ─────────────────────────────────────── */
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ─── Handler ───────────────────────────────────────────────────────────── */
export async function POST(req: NextRequest) {
  // Rate limiting — use x-forwarded-for (Vercel) or fallback
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many messages. Please try again later.' },
      { status: 429 }
    );
  }

  // Parse body
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  // Basic presence validation
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Name, email, and message are required.' },
      { status: 400 }
    );
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: 'Invalid email address.' },
      { status: 400 }
    );
  }

  // Length limits — keeps abuse and giant payloads out of the inbox
  if (
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.length > MAX_MESSAGE
  ) {
    return NextResponse.json(
      {
        error: `Please keep your name under ${MAX_NAME} characters and your message under ${MAX_MESSAGE}.`,
      },
      { status: 400 }
    );
  }

  // Escape everything that goes into the HTML body
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br/>');

  // Send via Resend. Without a key the Resend constructor throws, which would
  // surface as a bare 500 the form can't explain — fail clearly instead.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set (add it to .env.local or Vercel env vars).');
    return NextResponse.json(
      { error: 'The email service is not configured right now' },
      { status: 503 }
    );
  }
  const resend = new Resend(apiKey);

  try {
    const { error: sendError } = await resend.emails.send({
      // Resend's shared test sender; switch to your own address once a
      // domain is verified on Resend.
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: 'vasanth11rvb2022@gmail.com',
      reply_to: email,
      subject: `New message from ${name.replace(/[\r\n]+/g, ' ')} — Portfolio Contact`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 12px;">
            New Portfolio Contact
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; color: #666; width: 80px; vertical-align: top;">
                <strong>Name</strong>
              </td>
              <td style="padding: 12px 0; color: #1a1a1a;">
                ${safeName}
              </td>
            </tr>
            <tr style="border-top: 1px solid #eee;">
              <td style="padding: 12px 0; color: #666; vertical-align: top;">
                <strong>Email</strong>
              </td>
              <td style="padding: 12px 0;">
                <a href="mailto:${safeEmail}" style="color: #3b82f6;">${safeEmail}</a>
              </td>
            </tr>
            <tr style="border-top: 1px solid #eee;">
              <td style="padding: 12px 0; color: #666; vertical-align: top;">
                <strong>Message</strong>
              </td>
              <td style="padding: 12px 0; color: #1a1a1a; line-height: 1.6;">
                ${safeMessage}
              </td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding: 12px; background: #f0f9ff;
                      border-radius: 8px; font-size: 13px; color: #666;">
            Sent from your portfolio contact form.
            Reply directly to this email to respond to ${safeName}.
          </div>
        </div>
      `,
    });

    // Resend v3 reports failures in the result instead of throwing
    if (sendError) {
      console.error('Resend error:', sendError);
      return NextResponse.json(
        { error: 'Failed to send email. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Resend error:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again.' },
      { status: 500 }
    );
  }
}
