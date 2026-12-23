/**
 * The sign-up, end to end: the form, the emailed link, /confirm/, the PDF and unsubscribe.
 *
 * Self-contained. It runs the real functions from api/ against the built site in dist/, with
 * a stand-in for Resend that keeps its own contacts and sent emails, so nothing is sent and
 * no key is needed. It proves how the site behaves for each answer Resend can give, not that
 * the live account delivers anything.
 *
 * Usage: npm run build, then node qa/check-signup.mjs (Node 22.18 or later)
 */
import { createServer } from 'node:http';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { chromium } from 'playwright';

/* The functions import each other as .js, which is what Vercel compiles them to. */
registerHooks({
  resolve: (specifier, context, next) =>
    next(context.parentURL?.includes('/api/') && specifier.startsWith('.') ? specifier.replace(/\.js$/, '.ts') : specifier, context),
});

const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push(true);
    console.log(`PASS ${name}`);
  } catch (error) {
    results.push(false);
    console.log(`FAIL ${name}\n     ${String(error?.message ?? error).split('\n')[0]}`);
  }
}
function assert(condition, message) {
  if (!condition) throw new Error(message);
}

/* ---- A stand-in for Resend ---- */
const PDF_FILE = 'api/_files/frame.pdf';
const PDF = fs.readFileSync(PDF_FILE);
const resend = {};
const reset = (over = {}) => Object.assign(resend, { sentToday: 3, sendStatus: 200, sendError: '', contacts: new Map(), emails: [], keys: new Map() }, over);
const reply = (status, body, headers = {}) => new Response(JSON.stringify(body), { status, headers });
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String(input));
  if (url.hostname !== 'api.resend.com') return realFetch(input, init);
  const method = init.method ?? 'GET';
  const key = init.headers.Authorization;
  const body = init.body ? JSON.parse(init.body) : null;
  if (url.pathname === '/emails' && method === 'GET') {
    assert(key === 'Bearer test-contacts', 'reading the count needs the contacts key');
    return reply(200, { data: [] }, { 'x-resend-daily-quota': String(resend.sentToday) });
  }
  if (url.pathname === '/emails') {
    assert(key === 'Bearer test-sending', 'emails must use the sending key');
    if (resend.sendStatus !== 200) return reply(resend.sendStatus, { name: resend.sendError });
    const id = init.headers['Idempotency-Key'];
    if (resend.keys.has(id)) return resend.keys.get(id) === init.body ? reply(200, { id }) : reply(409, { name: 'invalid_idempotent_request' });
    resend.keys.set(id, init.body);
    resend.emails.push(body);
    return reply(200, { id });
  }
  assert(key === 'Bearer test-contacts', 'contacts must use the contacts key');
  const [, , email, , segment] = url.pathname.split('/').map(decodeURIComponent);
  if (method === 'POST' && !email) {
    if (resend.contacts.has(body.email)) return reply(409, { name: 'already_exists' });
    resend.contacts.set(body.email, { unsubscribed: body.unsubscribed, segments: new Set(body.segments.map((s) => s.id)) });
    return reply(201, { id: body.email });
  }
  const contact = resend.contacts.get(email);
  if (!contact) return reply(404, { name: 'not_found' });
  if (segment) contact.segments.add(segment);
  else Object.assign(contact, body);
  return reply(200, {});
};

/* ---- The built site and the functions on one local port ---- */
Object.assign(process.env, {
  RESEND_SENDING_KEY: 'test-sending', RESEND_CONTACTS_KEY: 'test-contacts', SIGNUP_SECRET: 'test-secret',
  RESEND_SEGMENT_FRAME: 'seg-frame', RESEND_SEGMENT_PRO: 'seg-pro',
  VERCEL_ENV: 'production',
});
const api = Object.fromEntries(await Promise.all(['subscribe', 'confirm', 'frame', 'unsubscribe'].map(async (name) => [name, await import(`../api/${name}.ts`)])));
const { createToken, readToken } = await import('../api/_lib/token.ts');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith('/api/')) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const handler = api[url.pathname.slice(5)]?.[req.method];
    const answer = handler
      ? await handler(new Request(url, { method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined }))
      : new Response(null, { status: 405 });
    res.writeHead(answer.status, Object.fromEntries(answer.headers));
    return res.end(Buffer.from(await answer.arrayBuffer()));
  }
  const file = path.join('dist', url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname);
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((done) => { server.listen(0, '127.0.0.1', done); });
const base = `http://127.0.0.1:${server.address().port}`;

const post = (route, body, headers = { origin: base }) =>
  realFetch(base + route, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
/** The link in the newest email, moved from the live address to this server. */
const linkIn = (pattern) => {
  const url = resend.emails.at(-1).text.match(pattern)[0];
  return base + new URL(url).pathname + new URL(url).search;
};
const CONFIRM = /https:\/\/\S+\/confirm\/\S+/;
const tokenOf = (url) => new URL(url).searchParams.get('token');

/* ---- The functions ---- */
await check('sign-up sends one email from our address and stores nothing', async () => {
  reset();
  const res = await post('/api/subscribe', { email: ' Reader@Example.com ', list: 'frame' });
  assert(res.status === 202 && (await res.json()).held === false, `status ${res.status}`);
  assert(resend.emails.length === 1 && resend.emails[0].to === 'reader@example.com', 'wrong email');
  assert(resend.emails[0].from === 'GreenSquare AI <hello@greensquare.ai>', 'wrong sender');
  assert(resend.contacts.size === 0, 'a contact was stored before confirmation');
});
await check('the link shows no email address, in the clear or encoded', async () => {
  const token = tokenOf(linkIn(CONFIRM));
  assert(!Buffer.from(token, 'base64url').toString('latin1').includes('reader'), 'address readable in the token');
});
await check('asking twice in an hour sends one email', async () => {
  reset();
  await post('/api/subscribe', { email: 'twice@example.com', list: 'frame' });
  const again = await post('/api/subscribe', { email: 'twice@example.com', list: 'frame' });
  assert(again.status === 202 && resend.emails.length === 1, `${resend.emails.length} emails`);
});
await check('bad addresses, other sites and bots send nothing', async () => {
  reset();
  for (const email of ['', 'nope', 'a@b', 'a b@c.com', '<x>@c.com', `${'a'.repeat(250)}@c.com`, 7, null]) {
    assert((await post('/api/subscribe', { email })).status === 400, `accepted ${email}`);
  }
  assert((await post('/api/subscribe', { email: 'a@example.com' }, { origin: 'https://evil.example' })).status === 403, 'other origin accepted');
  assert((await post('/api/subscribe', { email: 'a@example.com' }, {})).status === 403, 'no origin accepted');
  assert((await post('/api/subscribe', { email: 'a@example.com', website: 'x' })).status === 202, 'the bot was told');
  assert(resend.emails.length === 0, 'an email was sent');
});
await check('at 89 emails today it sends; at 90 it holds until after midnight UTC', async () => {
  reset({ sentToday: 89 });
  await post('/api/subscribe', { email: 'a@example.com' });
  assert(!resend.emails[0].scheduled_at, 'held too early');
  reset({ sentToday: 90 });
  const res = await post('/api/subscribe', { email: 'b@example.com' });
  assert((await res.json()).held === true, 'reader not told');
  const at = new Date(resend.emails[0].scheduled_at);
  assert(at > new Date() && at - Date.now() < 86_400_000 + 660_000 && at.getUTCHours() === 0, `scheduled for ${at.toISOString()}`);
});
await check('a full day or month answers "busy"; other refusals answer "provider"', async () => {
  for (const name of ['daily_quota_exceeded', 'monthly_quota_exceeded']) {
    reset({ sendStatus: 429, sendError: name });
    assert((await post('/api/subscribe', { email: 'a@example.com' })).status === 429, name);
  }
  reset({ sendStatus: 403, sendError: 'validation_error' });
  assert((await post('/api/subscribe', { email: 'a@example.com' })).status === 502, 'refusal not reported');
});
await check('confirming saves the contact to its own list and emails the PDF once', async () => {
  reset();
  await post('/api/subscribe', { email: 'yes@example.com', list: 'frame' });
  const token = tokenOf(linkIn(CONFIRM));
  const res = await post('/api/confirm', { token });
  const body = await res.json();
  assert(res.status === 200 && body.emailed && body.download.startsWith('/api/frame?token='), JSON.stringify(body));
  const contact = resend.contacts.get('yes@example.com');
  assert(contact && !contact.unsubscribed && [...contact.segments].join() === 'seg-frame', 'contact wrong');
  const email = resend.emails.at(-1);
  assert(Buffer.from(email.attachments[0].content, 'base64').equals(PDF), 'PDF not attached');
  assert(email.headers['List-Unsubscribe'] && email.headers['List-Unsubscribe-Post'], 'no one-click unsubscribe');
  assert((await post('/api/confirm', { token })).status === 200 && resend.emails.length === 2, 'confirming twice sent twice');
});
await check('the download link gives the PDF; a changed link does not', async () => {
  const { download } = await (await post('/api/confirm', { token: createToken({ email: 'd@example.com', list: 'frame', purpose: 'confirm', exp: Date.now() + 1000 }, 'test-secret') })).json();
  const file = await realFetch(base + download);
  assert(file.headers.get('content-type') === 'application/pdf' && Buffer.from(await file.arrayBuffer()).equals(PDF), 'no PDF');
  const changed = await realFetch(`${base}${download.slice(0, -2)}xx`, { redirect: 'manual' });
  assert(changed.status === 302 && changed.headers.get('location').endsWith('/#get-frame'), `status ${changed.status}`);
});
await check('Pro early access joins its own list and gets no PDF', async () => {
  reset();
  await post('/api/subscribe', { email: 'pro@example.com', list: 'pro' });
  const body = await (await post('/api/confirm', { token: tokenOf(linkIn(CONFIRM)) })).json();
  assert(body.list === 'pro' && !body.download, JSON.stringify(body));
  assert([...resend.contacts.get('pro@example.com').segments].join() === 'seg-pro' && resend.emails.length === 1, 'wrong list or an extra email');
});
await check('changed, expired and wrong-purpose links are refused', async () => {
  const claims = { email: 'x@example.com', list: 'frame', purpose: 'confirm', exp: Date.now() + 60_000 };
  const good = createToken(claims, 'test-secret');
  assert(readToken(good, 'confirm', 'test-secret')?.email === 'x@example.com', 'a good link was refused');
  const bad = [good.slice(0, -1), `${good.slice(0, 20)}A${good.slice(21)}`, '', 'x', null, createToken(claims, 'other'), createToken({ ...claims, exp: Date.now() - 1 }, 'test-secret'), createToken({ ...claims, purpose: 'unsubscribe' }, 'test-secret')];
  reset();
  for (const token of bad) assert((await post('/api/confirm', { token })).status === 400, `accepted ${token}`);
  assert(resend.contacts.size === 0, 'a contact was stored');
});
await check('someone who left can sign up again; unsubscribing works from a mail app with no origin', async () => {
  reset();
  resend.contacts.set('back@example.com', { unsubscribed: true, segments: new Set() });
  await post('/api/subscribe', { email: 'back@example.com' });
  await post('/api/confirm', { token: tokenOf(linkIn(CONFIRM)) });
  const contact = resend.contacts.get('back@example.com');
  assert(!contact.unsubscribed && contact.segments.has('seg-frame'), 'not back on the list');
  const oneClick = resend.emails.at(-1).headers['List-Unsubscribe'].slice(1, -1);
  const res = await realFetch(base + new URL(oneClick).pathname + new URL(oneClick).search, { method: 'POST', body: new URLSearchParams({ 'List-Unsubscribe': 'One-Click' }) });
  assert(res.status === 200 && contact.unsubscribed, `status ${res.status}`);
});
await check('if the PDF email fails, the page still offers the download', async () => {
  const token = createToken({ email: 'm@example.com', list: 'frame', purpose: 'confirm', exp: Date.now() + 60_000 }, 'test-secret');
  reset({ sendStatus: 500 });
  const body = await (await post('/api/confirm', { token })).json();
  assert(body.emailed === false && body.download, JSON.stringify(body));
  reset();
  fs.renameSync(PDF_FILE, `${PDF_FILE}.away`);
  try { await post('/api/confirm', { token }); } finally { fs.renameSync(`${PDF_FILE}.away`, PDF_FILE); }
  assert(resend.emails.length === 1 && !resend.emails[0].attachments && /Download Frame: https/.test(resend.emails[0].text), 'no email with a link');
});
await check('a preview emails only its test addresses', async () => {
  reset();
  process.env.VERCEL_ENV = 'preview';
  const none = await post('/api/subscribe', { email: 'tester@example.com' });
  process.env.SIGNUP_TEST_EMAILS = 'other@example.com, Tester@example.com';
  const listed = await post('/api/subscribe', { email: 'tester@example.com' });
  const stranger = await post('/api/subscribe', { email: 'stranger@example.com' });
  process.env.VERCEL_ENV = 'production';
  delete process.env.SIGNUP_TEST_EMAILS;
  assert([none.status, listed.status, stranger.status].join() === '403,202,403', `${none.status}, ${listed.status}, ${stranger.status}`);
  assert(resend.emails.length === 1 && resend.emails[0].to === 'tester@example.com', 'wrong emails sent');
});
await check('with a setting missing, every function says so and sends nothing', async () => {
  reset();
  const saved = process.env.SIGNUP_SECRET;
  delete process.env.SIGNUP_SECRET;
  const statuses = [await post('/api/subscribe', { email: 'a@example.com' }), await post('/api/confirm', {}), await post('/api/unsubscribe', {})].map((r) => r.status);
  process.env.SIGNUP_SECRET = saved;
  assert(statuses.every((s) => s === 503) && resend.emails.length === 0, statuses.join());
});

/* ---- The pages, in a browser ---- */
const browser = await chromium.launch();
async function open(route, options = {}) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.route((url) => url.origin !== base, (r) => r.abort());
  await page.goto(base + route, { waitUntil: 'load' });
  return { page, errors, close: () => context.close() };
}
async function fill(page, email) {
  const form = page.locator('.capture-form').first();
  await page.waitForSelector('astro-island:not([ssr]) .capture-form');
  await form.locator('input[type=email]').fill(email);
  await form.locator('button[type=submit]').click();
  return form;
}
const names = (page) => page.evaluate(() => (window.vaq ?? []).filter((e) => e[0] === 'event').map((e) => e[1].name));

await check('home to PDF: sign up, open the link, confirm, download', async () => {
  reset();
  const { page, errors, close } = await open('/');
  await fill(page, 'reader@example.com');
  await page.getByRole('heading', { name: 'Check your inbox' }).waitFor();
  assert(await page.evaluate(() => document.activeElement?.classList.contains('capture-ready__heading')), 'focus not moved');
  assert(!JSON.stringify(await page.evaluate(() => window.vaq ?? [])).includes('reader@'), 'address in analytics');
  await page.goto(linkIn(CONFIRM), { waitUntil: 'load' });
  assert(resend.contacts.size === 0, 'opening the link confirmed the address');
  await page.getByRole('button', { name: 'Confirm and get Frame' }).click();
  await page.getByRole('heading', { name: 'You’re in. Here’s Frame' }).waitFor();
  assert(resend.contacts.has('reader@example.com'), 'not on the list');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Download the PDF' }).click()]);
  assert(download.suggestedFilename() === 'Frame.pdf', download.suggestedFilename());
  const events = await names(page);
  assert(events.includes('frame_free_confirmed') && events.includes('frame_free_pdf_requested'), events.join());
  const cleaned = await page.evaluate(() => window.webAnalyticsBeforeSend({ type: 'pageview', url: location.href }).url);
  assert(!cleaned.includes('token'), 'the token reaches analytics');
  assert(errors.length === 0, errors.join());
  await close();
});
await check('Pro page to early access list', async () => {
  reset();
  const { page, close } = await open('/pro/');
  await fill(page, 'pro@example.com');
  await page.getByRole('heading', { name: 'Check your inbox' }).waitFor();
  await page.goto(linkIn(CONFIRM), { waitUntil: 'load' });
  await page.getByRole('button', { name: 'Confirm my email' }).click();
  await page.getByRole('heading', { name: 'You’re on the early access list' }).waitFor();
  assert(resend.contacts.get('pro@example.com').segments.has('seg-pro'), 'wrong list');
  await close();
});
await check('a bad address is explained, kept and focused, and no request goes out', async () => {
  reset();
  const { page, close } = await open('/');
  const form = await fill(page, 'not-an-address');
  assert(/full email address/.test(await form.locator('.form-status').innerText()), 'no message');
  assert(await form.locator('input[type=email]').inputValue() === 'not-an-address', 'typed value lost');
  assert(await page.evaluate(() => document.activeElement?.getAttribute('type')) === 'email', 'focus lost');
  assert(resend.emails.length === 0, 'a request was sent');
  await close();
});
await check('held, busy, refused and offline each say what happened and what to do', async () => {
  const cases = [
    [{ sentToday: 95 }, 'on its way tomorrow', '.capture-ready'],
    [{ sendStatus: 429, sendError: 'daily_quota_exceeded' }, 'Try again tomorrow', '.form-status--error'],
    [{ sendStatus: 500 }, 'Try again in a minute', '.form-status--error'],
  ];
  for (const [state, text, where] of cases) {
    reset(state);
    const { page, close } = await open('/');
    await fill(page, 'a@example.com');
    await page.locator(where).first().filter({ hasText: text }).waitFor({ timeout: 4000 });
    await close();
  }
  const { page, close } = await open('/');
  await page.route('**/api/subscribe', (r) => r.abort());
  const form = await fill(page, 'a@example.com');
  await form.locator('.form-status--error').filter({ hasText: 'Check your connection' }).waitFor({ timeout: 4000 });
  assert(await form.locator('input[type=email]').inputValue() === 'a@example.com', 'typed value lost');
  await close();
});
await check('a slow answer shows progress and sends once', async () => {
  reset();
  const { page, close } = await open('/');
  let requests = 0;
  await page.route('**/api/subscribe', async (r) => { requests += 1; await new Promise((done) => { setTimeout(done, 800); }); await r.continue(); });
  const form = await fill(page, 'slow@example.com');
  await form.locator('input[type=email]').press('Enter');
  assert(await form.locator('button[type=submit]').isDisabled(), 'button still live');
  await page.getByRole('heading', { name: 'Check your inbox' }).waitFor();
  assert(requests === 1, `${requests} requests`);
  await close();
});
await check('an old link explains itself and offers a new one on the right list', async () => {
  reset();
  for (const [query, button] of [['', 'Get Frame'], ['?list=pro&token=x', 'Request early access']]) {
    const { page, close } = await open(`/confirm/${query}`);
    if (query) await page.getByRole('button', { name: 'Confirm my email' }).click();
    await page.getByRole('heading', { name: 'This link no longer works' }).waitFor();
    assert(await page.locator('main').getByRole('button', { name: button }).isVisible(), `no ${button} form`);
    assert(await page.locator('.confirm__form:visible').count() === 1, 'both forms show');
    await close();
  }
});
await check('the unsubscribe page takes one press', async () => {
  reset();
  resend.contacts.set('leave@example.com', { unsubscribed: false, segments: new Set(['seg-frame']) });
  const token = createToken({ email: 'leave@example.com', list: 'frame', purpose: 'unsubscribe', exp: 0 }, 'test-secret');
  const { page, close } = await open(`/unsubscribe/?token=${token}`);
  assert(!resend.contacts.get('leave@example.com').unsubscribed, 'opening the page unsubscribed them');
  await page.locator('#leave-button').click();
  await page.getByRole('heading', { name: 'You’re unsubscribed' }).waitFor();
  assert(resend.contacts.get('leave@example.com').unsubscribed, 'still subscribed');
  assert(await page.locator('#leave-button').isHidden(), 'the button is still showing');
  await close();
});
await check('without scripts, both forms give way to an email address', async () => {
  for (const [route, subject] of [['/', 'Frame'], ['/pro/', 'Frame%20Pro%20early%20access']]) {
    const { page, close } = await open(route, { javaScriptEnabled: false });
    assert(await page.locator('.capture-island button[type=submit]:visible').count() === 0, `${route} shows a dead button`);
    assert(await page.locator(`a[href$="subject=${subject}"]`).first().isVisible(), `${route} has no email route`);
    await close();
  }
});
await check('blocked storage and analytics do not stop a sign-up', async () => {
  reset();
  const context = await browser.newContext();
  await context.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
    window.va = () => { throw new Error('blocked'); };
  });
  const page = await context.newPage();
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await fill(page, 'blocked@example.com');
  await page.getByRole('heading', { name: 'Check your inbox' }).waitFor();
  await context.close();
});
await check('campaign tags keep known values only, and no event carries more than two labels', async () => {
  reset();
  const { page, close } = await open('/?utm_source=LinkedIn&utm_campaign=Frame-Free-Launch&utm_content=jane.doe@acme.com&gs_channel=sk_live_51HxYz&utm_medium=0412345678');
  await fill(page, 'person@example.com');
  await page.getByRole('heading', { name: 'Check your inbox' }).waitFor();
  const queued = await page.evaluate(() => window.vaq ?? []);
  const seen = JSON.stringify(queued.filter((e) => e[0] === 'event')) + (await page.evaluate(() => localStorage.getItem('gs_acquisition_v3')));
  assert(/linkedin/.test(seen) && /frame-free-launch/.test(seen), 'known tags lost');
  assert(!/jane|acme|sk_live|0412|person@/.test(seen), 'a free-text value was kept');
  assert(queued.filter((e) => e[0] === 'event').every((e) => Object.keys(e[1].data ?? {}).length <= 2), 'an event has more than two labels');
  await close();
});

await browser.close();
server.close();
const failed = results.filter((ok) => !ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed. Resend was not contacted.`);
process.exit(failed ? 1 : 0);
