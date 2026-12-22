import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const base = process.env.QA_BASE_URL || 'http://127.0.0.1:4321';
/* QA 2026-10-09: the new routes, the legal pages and the 404 added. The 404 is reached
   through a path that does not exist, so it is served with its real status. */
const allRoutes = ['/', '/product/', '/free/', '/pro/', '/research/', '/benchmark/', '/about/', '/case-studies/', '/case-studies/strategy/', '/case-studies/board-paper/', '/case-studies/program-delivery/', '/start/', '/confirm/', '/unsubscribe/', '/legal/privacy/', '/legal/terms/', '/legal/cookies/', '/qa-missing-page/'];
/* QA_ROUTES and QA_VIEWPORTS take comma-separated names, to re-check one page after a fix or
   to split the run. CI sets neither and checks everything. */
const only = (name) => (process.env[name] || '').split(',').filter(Boolean);
const routes = allRoutes.filter((r) => !only('QA_ROUTES').length || only('QA_ROUTES').includes(r));
const expectedStatus = (route) => (route === '/qa-missing-page/' ? 404 : 200);
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'mobile', width: 390, height: 844 },
].filter((v) => !only('QA_VIEWPORTS').length || only('QA_VIEWPORTS').includes(v.name));
const output = 'qa/launch';
const browser = await chromium.launch();
const results = [];
let failed = false;

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${String(error)}`));
    const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(250);
    const status = response?.status() ?? 0;
    const state = await page.evaluate(() => ({
      h1: Boolean(document.querySelector('h1')),
      mains: document.querySelectorAll('main').length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      body: document.body.innerText,
    }));
    if (status !== expectedStatus(route)) errors.push(`HTTP ${status}`);
    if (!state.h1) errors.push('Primary heading missing');
    if (state.mains !== 1) errors.push(`Expected one main landmark, found ${state.mains}`);
    if (state.scrollWidth > state.clientWidth + 2) errors.push(`Horizontal overflow ${state.scrollWidth}/${state.clientWidth}`);
    if (/\b(?:Compass|Lens)\b|Decision Frame|The Decision(?! Brief)|\bGreenSquare\b(?! AI)/.test(state.body)) errors.push('Retired product name visible');

    /* Composition, checked per archetype rather than site wide.

       A marketing page answers "is this for me" and opens on a centred claim. An
       evidence page answers "does this hold" and opens as a document, left aligned.
       Asserting one alignment everywhere would fail the evidence pages for behaving
       correctly, so the assertion follows the archetype.

       Centring is measured per rendered line, not on the h1 box: a left aligned
       heading that happens to fill its container has a perfectly centred box, so the
       box test on its own passes exactly the case worth catching. */
    /* Two independent properties, not one archetype flag. /about/ opens as a document
       and closes on the conversion block, so it is editorial at the top and marketing
       at the bottom; collapsing these into one set fails it for being correct. */
    /* Home, Product and Case studies open centred (22 December 2026); every other page opens
       with one left-aligned h1. Since 10 November 2026 the grounds are
       white with a pale green wash for alternate bands, and forest is allowed only on
       the closing band, which these pages carry. A page opts in to a
       centred opening through CENTRED_HERO. */
    const CENTRED_HERO = new Set(['/', '/product/', '/case-studies/']);
    const FOREST_CLOSE = new Set(['/', '/product/', '/free/', '/pro/', '/case-studies/', '/case-studies/strategy/', '/case-studies/board-paper/', '/case-studies/program-delivery/']);
    const composition = await page.evaluate((isMarketing) => {
      const parse = (value) => {
        const match = value.match(/rgba?\(([^)]+)\)/);
        if (!match) return null;
        const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
      };
      const name = (el) => {
        if (el.id) return `#${el.id}`;
        const cls = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean)[0];
        return el.tagName.toLowerCase() + (cls ? `.${cls}` : '');
      };

      const h1 = document.querySelector('h1');
      const box = h1.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(h1);
      const lines = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
      const mid = document.documentElement.clientWidth / 2;
      const offCentre = Math.max(
        Math.abs((box.left + box.right) / 2 - mid),
        ...lines.map((r) => Math.abs((r.left - box.left) - (box.right - r.right)) / 2),
      );
      /* Left aligned means every rendered line starts at the heading's own left edge.
         Testing raggedness instead would never fire: centred text is ragged too. */
      const leftFlush = lines.length > 0 && lines.every((r) => Math.abs(r.left - box.left) <= 2);

      /* Ground census. White is the canvas; forest is allowed on the single conversion
         block a marketing page closes with. Nav and footer sit outside <main> and are
         never visited. A translucent or image ground counts as its own value, so a tint
         cannot hide behind the contrast sweep's skip rule. */
      const main = document.querySelector('main');
      const ground = (el) => {
        for (let n = el; n && n !== main.parentElement; n = n.parentElement) {
          const st = getComputedStyle(n);
          if (st.backgroundImage !== 'none') return `image@${name(n)}`;
          const bg = parse(st.backgroundColor);
          if (bg && bg.a === 1) return `${bg.r},${bg.g},${bg.b}`;
          if (bg && bg.a > 0) return `translucent@${name(n)}`;
        }
        const body = parse(getComputedStyle(document.body).backgroundColor);
        return body && body.a === 1 ? `${body.r},${body.g},${body.b}` : '255,255,255';
      };
      const grounds = new Map();
      for (const sec of main.querySelectorAll('section')) {
        if (sec.closest('[data-product-demo]')) continue;
        const g = ground(sec);
        if (!grounds.has(g)) grounds.set(g, name(sec));
      }
      return { offCentre: Math.round(offCentre * 100) / 100, leftFlush, isMarketing,
               grounds: [...grounds.entries()] };
    }, CENTRED_HERO.has(route));

    if (composition.isMarketing) {
      if (composition.offCentre > 2) errors.push(`Marketing h1 off centre by ${composition.offCentre}px`);
    } else if (!composition.leftFlush) {
      errors.push('Evidence h1 is not left aligned; evidence pages open as a document');
    }
    const WHITE = '255,255,255';
    const WASH = '244,244,244';
    const FOREST = '19,63,38';
    const stray = composition.grounds.filter(([g]) => g !== WHITE && g !== WASH && g !== FOREST);
    if (stray.length) errors.push(`Ground census: ${stray.map(([g, sec]) => `${sec} ${g}`).join(' | ')}`);
    const forest = composition.grounds.filter(([g]) => g === FOREST);
    if (forest.length && !FOREST_CLOSE.has(route)) errors.push('Forest ground on a page that closes white');
    if (forest.length > 1) errors.push(`${forest.length} forest grounds; the close is the only one`);


    if (route === '/') {
      /* The first screen is one claim, one line and the page's one form: no worked case
         beside it (22 December 2026). The cases show once, further down. */
      if (await page.locator('main').getByRole('button', { name: 'Get Frame', exact: true }).count() !== 1) errors.push('Home needs exactly one Frame form');
      if (await page.locator('[data-film]').count()) errors.push('The film belongs on /free/');
      if (await page.locator('main > section').first().locator('[data-fictional], figure').count()) errors.push('The opening carries more than the claim and the form');
      if (await page.locator('main > section[data-fictional]').count() !== 1) errors.push('The cases should show once on Home');
      if (/registered Australian business|Who is behind/i.test(state.body)) errors.push('Home talks about the business behind the product');
    }
    if (route === '/product/') {
      /* One stage at a time, and the workspace follows the stage and the agent chosen. */
      const scene = () => page.locator('[data-scene].is-active').evaluateAll((els) => els.map((el) => el.dataset.scene).join());
      if (await page.locator('.as__stage:visible').count() !== 1 || await scene() !== 'frame') errors.push('The demonstration should open on the decision, with Frame');
      await page.getByRole('tab', { name: 'Sign-off' }).click();
      if (await page.locator('.as__stage:visible').count() !== 1 || await scene() !== 'board-paper') errors.push('Choosing a stage did not switch the agents and the workspace');
      await page.getByRole('button', { name: /^Presentation/ }).click();
      if (await scene() !== 'presentation') errors.push('Choosing an agent did not switch the workspace');
      if (await page.locator('main article').count() < 2) errors.push('A product is missing from the Product page');
      await page.waitForTimeout(2200);
    }
    if (route === '/case-studies/') {
      /* One case at a time, chosen from the row, and the choice survives in the address. */
      const shown = () => page.locator('.case-panel:visible').evaluateAll((els) => els.map((el) => el.id).join());
      if (await shown() !== 'strategy') errors.push(`Expected the strategy case first, found ${await shown()}`);
      await page.getByRole('tab', { name: 'Board paper' }).click();
      if (await shown() !== 'board-paper' || !page.url().endsWith('#board-paper')) errors.push('Choosing a case did not switch the panel and the address');
      await page.getByRole('tab', { name: 'Board paper' }).press('ArrowRight');
      if (await shown() !== 'program-delivery') errors.push('Arrow keys do not move along the row of cases');
      await page.goto(base + route + '#board-paper');
      await page.reload();
      if (await shown() !== 'board-paper') errors.push('A link to a case does not open it');
      if (!/illustrative/i.test(state.body) || !/fictional/i.test(state.body)) errors.push('The page does not say the cases are illustrative and fictional');
    }
    if (route === '/free/') {
      if (await page.getByLabel('Email address').count() !== 1) errors.push('/free/ needs exactly one email field');
      if (await page.locator('main').getByRole('button', { name: 'Get Frame', exact: true }).count() !== 1) errors.push('Free submit action missing');
      if (await page.locator('[data-film]').count() !== 1) errors.push('Frame Free film missing');
      if (!/Frame Pro/i.test(state.body) || !/in development/i.test(state.body)) errors.push('Pro boundary missing');
    }
    if (route === '/pro/') {
      if (await page.getByRole('button', { name: /Request early access/i }).count() !== 1) errors.push('/pro/ needs exactly one waitlist form');
      /* No price is published since 17 December 2026: Frame Pro reads as coming soon. */
      if (!/coming soon/i.test(state.body) || !/No payment is taken/.test(state.body) || !/In development/.test(state.body)) errors.push('Pro availability, status or payment line missing');
    }
    if (route === '/research/') {
      /* The Decision Brief demonstration moved here from /product/ on 10 November 2026. */
      const tabs = page.getByRole('tab');
      if (await tabs.count() !== 3) errors.push('Product demo tabs missing');
      else {
        await page.getByRole('tab', { name: /Decision Brief/i }).click();
        if (!await page.getByRole('tabpanel', { name: /Decision Brief/i }).isVisible()) errors.push('Decision Brief panel did not activate');
        if (!/demo=brief/.test(page.url())) errors.push('Product demo state not deep-linked');
        await page.getByRole('tab', { name: /Decision Brief/i }).press('Home');
        if (await page.locator('[data-demo-tab="brought"]').getAttribute('aria-selected') !== 'true') errors.push('Product demo keyboard navigation failed');
      }
      if (!/does not validate Frame Free/i.test(state.body)) errors.push('Research plan boundary missing');
    }

    if (viewport.name === 'mobile') {
      // Use the stable control ID because the accessible name intentionally
      // changes between "Open menu" and "Close menu" as state changes.
      const menu = page.locator('#v-nav-toggle');
      if (await menu.count() !== 1) errors.push('Mobile menu button missing');
      else {
        await menu.click();
        if (await menu.getAttribute('aria-expanded') !== 'true') errors.push('Mobile menu did not open');
        await menu.press('Escape');
        if (await menu.getAttribute('aria-expanded') !== 'false') errors.push('Mobile menu did not close on Escape');
      }
    }

    const axe = await new AxeBuilder({ page }).analyze();
    const serious = axe.violations.filter((item) => ['critical', 'serious'].includes(item.impact ?? ''));
    if (serious.length) errors.push(`Axe: ${serious.map((item) => item.id).join(', ')}`);
    /* Axe cannot always resolve a background it did not paint itself and returns those
       cases as `incomplete` rather than a violation. A white link on a white card scored
       1:1 in production and passed this gate for exactly that reason.
       These are recorded, not failed. Axe reported the homepage hero CTA as "overlapped
       by another element" at tablet and mobile, and it is not: elementsFromPoint at the
       button's centre returns the button, and the hero visual starts 57px below it.
       Failing on that would train the reader to ignore the gate. The sweep below resolves
       backgrounds by ancestor walk and is the authority for contrast. */
    const unresolved = axe.incomplete
      .filter((item) => item.id === 'color-contrast')
      .flatMap((item) => item.nodes.map((node) => node.target.join(' ')));

    const contrastFailures = await page.evaluate(() => {
      const parse = (value) => {
        const match = value.match(/rgba?\(([^)]+)\)/);
        if (!match) return null;
        const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
      };
      const luminance = ({ r, g, b }) => {
        const channel = (v) => { const n = v / 255; return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4; };
        return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
      };
      const ratio = (fg, bg) => {
        const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
        return (hi + 0.05) / (lo + 0.05);
      };
      const over = (fg, bg) => ({
        r: fg.a * fg.r + (1 - fg.a) * bg.r,
        g: fg.a * fg.g + (1 - fg.a) * bg.g,
        b: fg.a * fg.b + (1 - fg.a) * bg.b,
      });
      /* The nearest opaque ancestor background is what the text actually sits on.
         An image or a translucent layer in the chain is not worth approximating, so
         those elements are skipped rather than guessed at. */
      const backdrop = (el) => {
        for (let node = el; node instanceof Element; node = node.parentElement) {
          const style = getComputedStyle(node);
          if (style.backgroundImage !== 'none') return null;
          const bg = parse(style.backgroundColor);
          if (bg && bg.a === 1) return bg;
          if (bg && bg.a > 0) return null;
        }
        return { r: 255, g: 255, b: 255, a: 1 };
      };
      const name = (el) => {
        if (el.id) return `#${el.id}`;
        const classes = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
        return el.tagName.toLowerCase() + classes.map((c) => `.${c}`).join('');
      };

      const found = [];
      for (const el of document.querySelectorAll('body *')) {
        if (el.closest('svg')) continue;
        const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (!ownText) continue;
        const style = getComputedStyle(el);
        if (style.visibility === 'hidden' || style.display === 'none' || style.opacity === '0') continue;
        const box = el.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) continue;
        const colour = parse(style.color);
        const bg = backdrop(el);
        if (!colour || !bg) continue;
        const size = parseFloat(style.fontSize);
        const weight = Number(style.fontWeight) || 400;
        const required = size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;
        const measured = ratio(colour.a < 1 ? over(colour, bg) : colour, bg);
        if (measured < required) {
          found.push({ selector: name(el), ratio: Math.round(measured * 100) / 100, required, text: el.textContent.trim().slice(0, 40) });
        }
      }
      const seen = new Set();
      return found.filter((item) => (seen.has(item.selector) ? false : seen.add(item.selector)));
    });
    if (contrastFailures.length) {
      errors.push(`Contrast: ${contrastFailures.map((c) => `${c.selector} ${c.ratio}:1 needs ${c.required}:1 ("${c.text}")`).join(' | ')}`);
    }

    const safeRoute = route === '/' ? 'home' : route === '/qa-missing-page/' ? '404' : route.replaceAll('/', '-').replace(/^-|-$/g, '');
    const screenshot = path.join(output, `${safeRoute}-${viewport.name}.png`);
    await page.screenshot({ path: screenshot, fullPage: true });
    const passed = errors.length === 0;
    if (!passed) failed = true;
    results.push({ route, viewport: viewport.name, status, errors, warnings: unresolved, screenshot, passed });
    await page.close();
  }
  await context.close();
}

const reduced = await browser.newContext({ viewport: viewports[0], reducedMotion: 'reduce' });
const reducedPage = await reduced.newPage();
await reducedPage.goto(base + '/free/', { waitUntil: 'domcontentloaded' });
await reducedPage.waitForTimeout(400);
/* /free/ carries one film (src/components/FrameFreeFilm.astro). The server renders
   only its poster and text equivalent; a script adds a muted, looping <video>, with a
   pause control, when motion is allowed and the figure nears the viewport, and removes it
   if reduced motion becomes active. So under reduced motion there is still no video and
   no autoplaying element in <main>, and nothing there may be animating after load; the
   disclosure and status transitions are the only motion left.
   This check loads the top of the page, before the film is near; qa/check-frame-free-film.mjs
   repeats it with the film scrolled into view and covers the motion-allowed behaviour. */
const reducedState = await reducedPage.evaluate(() => ({
  media: document.querySelectorAll('main video, main [autoplay]').length,
  runningAnimations: document.querySelector('main').getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
}));
const reducedPassed = reducedState.media === 0 && reducedState.runningAnimations === 0;
if (!reducedPassed) failed = true;
results.push({ route: '/free/', viewport: 'desktop-reduced-motion', reducedState, passed: reducedPassed });
await reduced.close();

await browser.close();
fs.writeFileSync(path.join(output, 'report.json'), JSON.stringify({ passed: !failed, results }, null, 2));
console.log(JSON.stringify({ passed: !failed, results }, null, 2));
if (failed) process.exit(1);
