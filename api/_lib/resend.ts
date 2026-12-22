/**
 * The three Resend calls the sign-up makes: send an email, save a contact, unsubscribe one.
 *
 * The Resend account is shared with another site and stays on the free plan: 100 emails a
 * day across the account, reset at midnight UTC. From HOLD_AT emails this site stops sending
 * for the day and schedules what is left for after the reset, so the other site always has
 * room.
 */
const API = 'https://api.resend.com';
export const HOLD_AT = 90;

export class QuotaReached extends Error {}

export interface Email {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
  attachments?: { filename: string; content: string }[];
}

const call = (path: string, key: string, init: RequestInit = {}) =>
  fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(init.headers as Record<string, string>) },
    signal: AbortSignal.timeout(8000),
  });

/** Emails the whole account has sent today, or null when Resend does not say. */
export async function sentToday(contactsKey: string): Promise<number | null> {
  try {
    const res = await call('/emails?limit=1', contactsKey);
    const used = Number.parseInt(res.headers.get('x-resend-daily-quota') ?? '', 10);
    return Number.isNaN(used) ? null : used;
  } catch {
    return null;
  }
}

/** Ten minutes past the next midnight UTC, when the daily count has reset. */
export function afterReset(now = new Date()): string {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 10)).toISOString();
}

/**
 * Sends one email, or schedules it for after the reset when the day is nearly full. Resend
 * drops a repeat of the same `idempotencyKey` for 24 hours, so a double click sends once.
 */
export async function sendEmail(email: Email, idempotencyKey: string, keys: { sending: string; contacts: string }): Promise<{ held: boolean }> {
  const held = ((await sentToday(keys.contacts)) ?? 0) >= HOLD_AT;
  const res = await call('/emails', keys.sending, {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify({
      from: 'GreenSquare AI <hello@greensquare.ai>',
      reply_to: 'hello@greensquare.ai',
      ...email,
      ...(held ? { scheduled_at: afterReset() } : {}),
    }),
  });
  if (res.ok) return { held };
  const error = (await res.json().catch(() => ({}))) as { name?: string };
  /* The key was used in the last 24 hours, so this email has already gone or is going. */
  if (error.name === 'invalid_idempotent_request' || error.name === 'concurrent_idempotent_requests') return { held };
  if (error.name === 'daily_quota_exceeded' || error.name === 'monthly_quota_exceeded') throw new QuotaReached(error.name);
  throw new Error(`Resend refused the email: ${res.status} ${error.name ?? ''}`);
}

/** Adds a confirmed address to one segment. Safe to repeat for an address already there. */
export async function saveContact(email: string, segment: string, key: string): Promise<void> {
  const created = await call('/contacts', key, {
    method: 'POST',
    body: JSON.stringify({ email, unsubscribed: false, segments: [{ id: segment }] }),
  });
  if (created.ok) return;
  const id = encodeURIComponent(email);
  const updated = await call(`/contacts/${id}`, key, { method: 'PATCH', body: JSON.stringify({ unsubscribed: false }) });
  const added = await call(`/contacts/${id}/segments/${segment}`, key, { method: 'POST' });
  if (!updated.ok || !added.ok) throw new Error(`Resend refused the contact: ${created.status}, ${updated.status}, ${added.status}`);
}

export async function unsubscribeContact(email: string, key: string): Promise<void> {
  const res = await call(`/contacts/${encodeURIComponent(email)}`, key, { method: 'PATCH', body: JSON.stringify({ unsubscribed: true }) });
  if (!res.ok && res.status !== 404) throw new Error(`Resend refused the unsubscribe: ${res.status}`);
}
