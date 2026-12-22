/** Settings and small helpers shared by the sign-up functions. */
import type { List } from './token.js';

export const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

/** The settings, or null while any of them is missing. No value is ever logged. */
export function settings() {
  const { RESEND_SENDING_KEY, RESEND_CONTACTS_KEY, SIGNUP_SECRET, RESEND_SEGMENT_FRAME, RESEND_SEGMENT_PRO, FRAME_PDF_URL } = process.env;
  if (!RESEND_SENDING_KEY || !RESEND_CONTACTS_KEY || !SIGNUP_SECRET || !RESEND_SEGMENT_FRAME || !RESEND_SEGMENT_PRO || !FRAME_PDF_URL) return null;
  return {
    keys: { sending: RESEND_SENDING_KEY, contacts: RESEND_CONTACTS_KEY },
    secret: SIGNUP_SECRET,
    segments: { frame: RESEND_SEGMENT_FRAME, pro: RESEND_SEGMENT_PRO } satisfies Record<List, string>,
    pdfUrl: FRAME_PDF_URL,
  };
}

/** Where links in an email point: the live site, or the preview that sent them. */
export function siteUrl(): string {
  const preview = process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
  return process.env.VERCEL_ENV !== 'production' && preview ? `https://${preview}` : 'https://www.greensquare.ai';
}

/**
 * Previews are open to anyone with the link and share the live site's daily email limit, so a
 * preview emails only the addresses in SIGNUP_TEST_EMAILS (comma-separated).
 */
export function mayEmail(email: string): boolean {
  if (process.env.VERCEL_ENV === 'production') return true;
  return (process.env.SIGNUP_TEST_EMAILS ?? '').split(',').some((allowed) => allowed.trim().toLowerCase() === email);
}

/** A form post has to come from a page on the same host. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

export async function body(request: Request): Promise<Record<string, unknown>> {
  try {
    const value = await request.json();
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}
