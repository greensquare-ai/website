/** GET /api/frame: the Frame PDF, for a confirmed address with a signed link. */
import { settings, siteUrl } from './_lib/http.js';
import { readToken } from './_lib/token.js';

export async function GET(request: Request): Promise<Response> {
  const config = settings();
  const token = new URL(request.url, siteUrl()).searchParams.get('token');
  if (!config || !readToken(token, 'download', config.secret)) return Response.redirect(`${siteUrl()}/#get-frame`, 302);
  const pdf = await fetch(config.pdfUrl, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (!pdf?.ok) return new Response('Frame could not be loaded. Try again, or write to hello@greensquare.ai.', { status: 502, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(pdf.body, {
    headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="Frame.pdf"', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
  });
}
