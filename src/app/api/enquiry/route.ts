import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { DELIVERY_FAILED_MESSAGE } from '@/data/contact';

// In-memory rate limiter: IP -> array of submission timestamps
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 3;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  // Forget old visitors so the list cannot grow without limit.
  if (rateLimitMap.size > 5000) rateLimitMap.clear();
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

// Heuristic for random strings: one long token with 5+ consonants in a row.
// Only used to flag an enquiry, never to drop it.
function isBotGibberish(text: string): boolean {
  if (!text) return false;
  const clean = text.trim();
  return clean.length >= 10 && !clean.includes(' ') && /[bcdfghjklmnpqrstvwxyz]{5,}/i.test(clean);
}

// Disposable email domain blocklist
const DISPOSABLE_DOMAINS = [
  'mailinator.com', 'guerrillamail.com', 'tempmail.com', 'throwaway.email',
  'yopmail.com', 'fakeinbox.com', 'sharklasers.com', 'guerrillamailblock.com',
  'grr.la', 'dispostable.com', 'maildrop.cc', '10minutemail.com',
  'trashmail.com', 'mailnesia.com', 'temp-mail.org', 'getnada.com'
];

function isDisposableEmail(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase();
  return DISPOSABLE_DOMAINS.some(d => domain === d || domain?.endsWith('.' + d));
}

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Visitors can post anything, so accept only text and cap its length.
function text(value: unknown, max = 200): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
    }
    const { website, _time } = body;
    const productSlug = text(body.productSlug);
    const productName = text(body.productName);
    const quantity = text(body.quantity);
    const company = text(body.company);
    const email = text(body.email, 300);

    // 1. Collect spam signals. Suspicious enquiries are still delivered, with a flagged subject.
    const spamSignals: string[] = [];
    if (website && typeof website === 'string' && website.trim().length > 0) {
      spamSignals.push('hidden field filled');
    }
    if (_time && typeof _time === 'number') {
      const elapsed = Date.now() - _time;
      if (elapsed > 0 && elapsed < 2000) spamSignals.push(`submitted in ${elapsed}ms`);
    }

    // 2. Validation
    if (!quantity || !company || !email) {
      return NextResponse.json(
        { success: false, error: 'Quantity, company, and email are required fields.' },
        { status: 400 }
      );
    }

    // 3. Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 254 || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // 4. Flag disposable email addresses and random-looking text
    if (isDisposableEmail(email)) spamSignals.push('disposable email address');
    if (isBotGibberish(company) || isBotGibberish(quantity)) spamSignals.push('random-looking text');

    // 5. Rate limit check
    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     request.headers.get('x-real-ip') || 
                     'unknown-ip';

    if (clientIp !== 'unknown-ip' && checkRateLimit(clientIp)) {
      return NextResponse.json(
        { success: false, error: 'Too many enquiries sent. Please try again in a few minutes.' },
        { status: 429 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      connectionTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const safeProduct = escapeHtml(productName || productSlug);
    const safeQty = escapeHtml(quantity);
    const safeCompany = escapeHtml(company);
    const safeEmail = escapeHtml(email);

    const mailOptions = {
      from: process.env.SMTP_USER || 'info@paraschemindia.com',
      to: 'info@paraschemindia.com',
      replyTo: { name: '', address: email },
      subject: `${spamSignals.length > 0 ? '[possible spam] ' : ''}New Product Enquiry: ${productName || productSlug} (${company})`,
      text: `Product: ${productName} (${productSlug})\nQuantity: ${quantity}\nCompany: ${company}\nEmail: ${email}${spamSignals.length > 0 ? `\n\nFlagged as possible spam: ${spamSignals.join(', ')}` : ''}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #1e40af; color: #ffffff; padding: 20px; text-align: center;">
            <h2 style="margin: 0; font-size: 20px;">New Product Enquiry</h2>
            <p style="margin: 4px 0 0 0; color: #bfdbfe; font-size: 13px;">${safeProduct}</p>
          </div>
          <div style="padding: 24px; background-color: #ffffff;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #475569;">Product:</td>
                <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safeProduct}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Quantity Required:</td>
                <td style="padding: 8px 0; color: #0f172a;">${safeQty}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Company:</td>
                <td style="padding: 8px 0; color: #0f172a;">${safeCompany}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #2563eb;">${safeEmail}</a></td>
              </tr>
            </table>
          </div>
          <div style="background-color: #f1f5f9; padding: 12px; text-align: center; font-size: 11px; color: #64748b;">
            Paras Chem India · Automated Product Enquiry System
          </div>
        </div>
      `,
    };

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Product enquiry NOT sent: SMTP_USER or SMTP_PASS is not configured.');
      return NextResponse.json(
        { success: false, error: DELIVERY_FAILED_MESSAGE },
        { status: 503 }
      );
    }

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: 'Product enquiry submitted successfully.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Enquiry API Error:', error);
    return NextResponse.json(
      { success: false, error: DELIVERY_FAILED_MESSAGE },
      { status: 500 }
    );
  }
}
