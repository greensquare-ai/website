/**
 * POST /api/subscribe: step one of the sign-up. Emails a link to confirm the address and
 * stores nothing. The address joins a list only at /api/confirm.
 */
import { createHash } from 'node:crypto';
import { confirmEmail } from './_lib/emails.js';
import { body, json, mayEmail, sameOrigin, settings, siteUrl } from './_lib/http.js';
import { QuotaReached, sendEmail } from './_lib/resend.js';
import { createToken, type List } from './_lib/token.js';

const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const HOUR = 3_600_000;

export async function POST(request: Request): Promise<Response> {
  if (!sameOrigin(request)) return json(403, { error: 'origin' });
  const config = settings();
  if (!config) return json(503, { error: 'not_ready' });

  const { email: rawEmail, list: rawList, website } = await body(request);
  /* `website` is a field people never see. A filled one is a bot, which is told all is well. */
  if (website) return json(202, { held: false });
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
  if (email.length > 254 || !EMAIL.test(email)) return json(400, { error: 'invalid' });
  if (!mayEmail(email)) return json(403, { error: 'preview' });
  const list: List = rawList === 'pro' ? 'pro' : 'frame';

  /* One email an hour for each address and list. The token is the same within the hour, so
     Resend sees a repeat as the same request and sends nothing. The link outlives the two
     days the email promises by a day, because a held email can wait that long to go. */
  const hour = Math.floor(Date.now() / HOUR);
  const token = createToken({ email, list, purpose: 'confirm', exp: (hour + 73) * HOUR }, config.secret);
  const id = createHash('sha256').update(`${email}:${list}:${hour}`).digest('hex');
  try {
    const { held } = await sendEmail(confirmEmail(email, list, `${siteUrl()}/confirm/?list=${list}&token=${token}`), `confirm-${id}`, config.keys);
    return json(202, { held });
  } catch (error) {
    if (error instanceof QuotaReached) return json(429, { error: 'busy' });
    console.error('subscribe:', error instanceof Error ? error.message : 'unknown');
    return json(502, { error: 'provider' });
  }
}
