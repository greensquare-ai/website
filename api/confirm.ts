/**
 * POST /api/confirm: step two of the sign-up. Checks the link, adds the address to its list
 * and, for Frame, emails the PDF and returns a download link for the page.
 *
 * It answers to a button press and not to the link itself, because company mail filters open
 * links before the reader does and would confirm addresses nobody has confirmed.
 */
import { createHash } from 'node:crypto';
import { frameEmail } from './_lib/emails.js';
import { body, json, sameOrigin, settings, siteUrl } from './_lib/http.js';
import { saveContact, sendEmail } from './_lib/resend.js';
import { createToken, readToken } from './_lib/token.js';

const DAY = 86_400_000;

async function pdfContent(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    return res.ok ? Buffer.from(await res.arrayBuffer()).toString('base64') : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!sameOrigin(request)) return json(403, { error: 'origin' });
  const config = settings();
  if (!config) return json(503, { error: 'not_ready' });
  const { token } = await body(request);
  const claims = readToken(token, 'confirm', config.secret);
  if (!claims) return json(400, { error: 'link' });
  const { email, list } = claims;

  try {
    await saveContact(email, config.segments[list], config.keys.contacts);
  } catch (error) {
    console.error('confirm, contact:', error instanceof Error ? error.message : 'unknown');
    return json(502, { error: 'provider' });
  }
  if (list === 'pro') return json(200, { list });

  /* Dated from the link, so confirming twice makes the same email and Resend sends one. */
  const download = `/api/frame?token=${createToken({ email, list, purpose: 'download', exp: claims.exp + 30 * DAY }, config.secret)}`;
  const leave = createToken({ email, list, purpose: 'unsubscribe', exp: 0 }, config.secret);
  const site = siteUrl();
  let emailed = false;
  try {
    const links = { download: site + download, start: `${site}/start/`, unsubscribe: `${site}/unsubscribe/?token=${leave}`, oneClick: `${site}/api/unsubscribe?token=${leave}` };
    const id = createHash('sha256').update(String(token)).digest('hex');
    await sendEmail(frameEmail(email, links, await pdfContent(config.pdfUrl)), `frame-${id}`, config.keys);
    emailed = true;
  } catch (error) {
    /* The page still offers the download, so a failed email never costs a reader the PDF. */
    console.error('confirm, email:', error instanceof Error ? error.message : 'unknown');
  }
  return json(200, { list, download, emailed });
}
