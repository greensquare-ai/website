/**
 * POST /api/unsubscribe: stops every email to an address. The page at /unsubscribe/ posts
 * here, and so do mail apps with a one-click unsubscribe button, which send no Origin.
 */
import { json, settings, siteUrl } from './_lib/http.js';
import { unsubscribeContact } from './_lib/resend.js';
import { readToken } from './_lib/token.js';

export async function POST(request: Request): Promise<Response> {
  const config = settings();
  if (!config) return json(503, { error: 'not_ready' });
  const claims = readToken(new URL(request.url, siteUrl()).searchParams.get('token'), 'unsubscribe', config.secret);
  if (!claims) return json(400, { error: 'link' });
  try {
    await unsubscribeContact(claims.email, config.keys.contacts);
    return json(200, { ok: true });
  } catch (error) {
    console.error('unsubscribe:', error instanceof Error ? error.message : 'unknown');
    return json(502, { error: 'provider' });
  }
}
