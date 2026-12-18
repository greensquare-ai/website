/**
 * Editorial guards over the built site.
 *
 * The numeric figures are protected by assertInvariants() in src/lib/benchmark.ts,
 * which fails the build rather than shipping a wrong count. The rules below are the
 * same idea applied to the words: constraints that are currently kept by care, and
 * would otherwise rot the first time someone edits a page without knowing why a
 * sentence is phrased the way it is.
 *
 * Each rule names the decision it enforces. See docs/decisions.md.
 *
 * Usage: node scripts/check-copy.mjs   (runs against dist/, after a build)
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? htmlFiles(path) : path.endsWith('.html') ? [path] : [];
  });
}

const NAMED_ENTITIES = {
  '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
  '&rarr;': '→', '&larr;': '←', '&rArr;': '⇒',
  '&mdash;': '—', '&ndash;': '–', '&middot;': '·', '&hellip;': '…',
};

/**
 * Visible text only. A rule about what a reader sees must not match markup or script.
 *
 * Entities are decoded, because a glyph written as &#8594; reads to a human exactly
 * like one written literally. An earlier version of this file missed an injected
 * arrow for precisely that reason.
 */
function visibleText(html) {
  let text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  for (const [entity, char] of Object.entries(NAMED_ENTITIES)) text = text.replaceAll(entity, char);
  text = text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)));
  return text.replace(/\s+/g, ' ');
}

/**
 * `test` returns an array of offending strings. An empty array passes.
 * `only` and `except` scope a rule to particular routes.
 */
const RULES = [
  {
    name: 'retired product names',
    decision: 'Frame is the product, Frame Free and Frame Pro the plans (2026-09-05)',
    test: (text) => [
      ...text.matchAll(/\bCompass\b/g),
      ...text.matchAll(/\bLens(?:\s4\.0)?\b/g),
      ...text.matchAll(/The Decision(?! Brief)/g),
      ...text.matchAll(/Decision Frame/g),
      /* GreenSquare is the company, not the product. `GreenSquare AI` is the only
         permitted form; a bare `GreenSquare` is the retired product name. The
         lookahead is what separates them, so do not simplify it away. */
      ...text.matchAll(/\bGreenSquare\b(?! AI)/g),
    ].map((m) => m[0]),
  },
  {
    name: 'unannounced product names',
    decision: 'Only Frame Free and Frame Pro are announced',
    test: (text) =>
      [...text.matchAll(/\b(Scout|Atlas|Spark|Forge|Realm)\b/g)].map((m) => m[0]),
  },
  {
    name: 'a model brand outside a compatibility or provenance statement',
    decision: 'Model names appear where they state what was tested, demonstrated or is compatible (2026-09-10)',
    /* The launch rule kept every model brand off the product surfaces. It was narrowed
       so that Frame Free can name what it was tested on and where a session's data goes.
       What stays banned is a brand used as an endorsement: "works best with", "built
       for", "optimised for", "recommended by". */
    test: (text) => [...text.matchAll(/\b(?:works best (?:with|on)|built for|optimised for|recommended by|endorsed by|partnered with)\s+(?:Claude|ChatGPT|Gemini|OpenAI|Anthropic|Google)\b/gi)].map((m) => m[0]),
  },
  {
    name: 'a placeholder left in visible copy',
    decision: 'Bracketed slots and TODOs never ship',
    test: (text) => [...text.matchAll(/\[(?:to be confirmed|TODO|TBC|placeholder)[^\]]*\]|\bTODO\b/g)].map((m) => m[0]),
  },
  {
    name: 'a private operator identifier',
    decision: 'The public credibility narrative remains capability-based and anonymous (2026-09-22)',
    test: (text) => [...text.matchAll(/\b(?:Karim|Sokarno|EY|EY-Parthenon|UNSW|FMVA)\b|hundreds-of-millions/gi)].map((m) => m[0]),
  },
  {
    name: 'a published price',
    decision: 'No price is published; Frame Pro is coming soon (2026-12-17, replacing the A$149 price of 2026-12-15)',
    test: (text) => [...text.matchAll(/(?:A?\$|AUD\s?)\d+(?:[,.]\d+)*/g)].map((m) => m[0]),
    // The demonstration transcript is a fictional case containing fictional money.
    // It is quoted evidence, not a Frame price. The same holds for the eight program
    // examples (src/data/program-examples/), whose frozen records carry fictional amounts,
    // on /examples/ and its record pages. Elsewhere a figure quoted from one of those
    // records is wrapped in a `data-fictional` span and skipped; every other amount fails.
    exempt: (route) => route.startsWith('benchmark') || route === 'examples' || route.startsWith('examples/'),
    ignoreFictional: true,
  },
  {
    name: 'an arrow glyph',
    decision: 'House style bans arrow glyphs',
    test: (text) => [...text.matchAll(/[→←⇒⟶]|(?:^|\s)->(?:\s|$)/g)].map((m) => m[0].trim()),
  },
  {
    name: 'an em dash',
    decision: 'House style bans em dashes',
    test: (text) => [...text.matchAll(/—/g)].map(() => 'em dash'),
  },
  {
    name: 'a claim about when the runs took place',
    decision: 'The run window is never claimable (dates.run_window is unverified)',
    test: (text) =>
      [...text.matchAll(/runs? (?:were |was )?(?:conducted|carried out|performed|took place|ran) (?:on|in|between|during|over)\b[^.]{0,40}/gi)].map((m) => m[0]),
  },
];

const failures = [];

for (const file of htmlFiles(DIST)) {
  const route = relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\/$/, '') || 'home';
  const html = readFileSync(file, 'utf8');
  // A redirect stub carries no prose worth checking.
  if (/http-equiv="?refresh"?/i.test(html) && html.length < 2000) continue;
  const text = visibleText(html);
  const textWithoutFictional = visibleText(html.replace(/<span\b[^>]*\sdata-fictional(?=[\s=>])[^>]*>[^<]*<\/span>/gi, ' '));

  for (const rule of RULES) {
    if (rule.except?.some((re) => re.test(route))) continue;
    if (rule.only && !rule.only.some((re) => re.test(route))) continue;
    if (rule.exempt?.(route)) continue;
    const hits = rule.test(rule.ignoreFictional ? textWithoutFictional : text, route);
    if (hits.length) {
      failures.push({ route, rule: rule.name, decision: rule.decision, hits: [...new Set(hits)].slice(0, 6), count: hits.length });
    }
  }
}

/**
 * Frame Free has one canonical boundary. A previous FAQ said it produced a
 * recommendation while the offer record said it stopped before evaluation.
 */
try {
  const free = visibleText(readFileSync(join(DIST, 'free', 'index.html'), 'utf8'));
  if (!/does not compare options, recommend a course of action or produce a Decision Brief/.test(free)) {
    failures.push({
      route: 'free',
      rule: 'the Frame Free output boundary is missing',
      decision: 'One canonical offer statement (2026-09-22)',
      hits: ['required boundary sentence absent'],
      count: 1,
    });
  }
  if (/produces a recommendation/i.test(free)) {
    failures.push({
      route: 'free',
      rule: 'Frame Free is said to produce a recommendation',
      decision: 'Frame Free stops before evaluation (2026-09-22)',
      hits: ['produces a recommendation'],
      count: 1,
    });
  }
} catch {
  failures.push({ route: 'free', rule: 'the Frame Free page did not build', decision: '', hits: [], count: 1 });
}

/**
 * Frame Pro is sold as a waitlist before it exists, so its page has to keep saying so: in
 * development, no payment taken, price and sale date not decided, the agent workspace
 * labelled illustrative, the earlier method's brief labelled as not Frame Pro output, and
 * an answer of No to whether it has been tested. Since 18 December 2026 the earlier study
 * is no longer summarised beside Pro (copy pack 4.4; the research page is cut).
 */
try {
  const pro = visibleText(readFileSync(join(DIST, 'pro', 'index.html'), 'utf8'));
  const required = [/in development/i, /No payment is taken/, /Not decided/, /earlier version of the method\. Fictional\. Frame Pro output may look different/, /Illustrative/, /Has Frame Pro been tested\? No\. It is still being built/];
  const missing = required.filter((re) => !re.test(pro)).map((re) => `missing: ${re.source}`);
  if (missing.length) {
    failures.push({ route: 'pro', rule: 'the Frame Pro page no longer says what is not settled', decision: 'A Frame Pro waitlist, coming soon (2026-12-15, price removed 2026-12-17, study line removed 2026-12-18)', hits: missing, count: missing.length });
  }
} catch {
  failures.push({ route: 'pro', rule: 'the Frame Pro page did not build', decision: '', hits: [], count: 1 });
}

try {
  const terms = visibleText(readFileSync(join(DIST, 'legal', 'terms', 'index.html'), 'utf8'));
  if (!/six-page PDF field guide/.test(terms) || /plain-text method file/i.test(terms)) {
    failures.push({
      route: 'legal/terms',
      rule: 'the legal deliverable differs from the offer record',
      decision: 'Frame Free is delivered as a six-page PDF field guide (2026-09-22)',
      hits: ['legal description must match the canonical offer'],
      count: 1,
    });
  }
} catch {
  failures.push({ route: 'legal/terms', rule: 'the terms page did not build', decision: '', hits: [], count: 1 });
}

/**
 * The composite is the figure most likely to be quoted without its qualification,
 * so it is checked structurally rather than by wording.
 */
const benchmark = join(DIST, 'benchmark', 'index.html');
try {
  const text = visibleText(readFileSync(benchmark, 'utf8'));
  if (/Produced a defensible brief/.test(text) && !/lowest of the five process check counts/.test(text)) {
    failures.push({
      route: 'benchmark',
      rule: 'the composite renders without its provenance line',
      decision: 'The composite never appears without saying what it is (2026-08-30)',
      hits: ['composite label present, provenance absent'],
      count: 1,
    });
  }
  if (!/not a test of Frame Free or Frame Pro/.test(text)) {
    failures.push({
      route: 'benchmark',
      rule: 'the historical naming boundary is missing',
      decision: 'Current plans must not inherit the frozen study claim',
      hits: ['required boundary sentence absent'],
      count: 1,
    });
  }
} catch {
  failures.push({ route: 'benchmark', rule: 'the benchmark page did not build', decision: '', hits: [], count: 1 });
}

/**
 * The research overview once said the loaded condition "matched or exceeded" the
 * informed baseline on judgement, which is the reverse of the record. The subject of
 * that verb is now checked on every page: the baseline may match or exceed the loaded
 * condition; the loaded condition may never be said to match or exceed the baseline.
 */
for (const file of htmlFiles(DIST)) {
  const route = relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\/$/, '') || 'home';
  const text = visibleText(readFileSync(file, 'utf8'));
  const reversed = [...text.matchAll(/loaded (?:condition|method)[^.]{0,60}matched or exceeded[^.]{0,40}baseline/gi)].map((m) => m[0]);
  if (reversed.length) {
    failures.push({ route, rule: 'the judgement result is stated the wrong way round', decision: 'One controlled research statement (2026-09-10)', hits: reversed.slice(0, 3), count: reversed.length });
  }
}

/**
 * Plain language (10 November 2026). Two rules that keep the rewrite from drifting back.
 *
 * Headings are statements, not sentences: no h1 or h2 ends in a full stop, on any page.
 *
 * The marketing pages use plain names, not the guide's terms or the research vocabulary.
 * Regions that must quote the guide or a frozen record are marked and skipped: the film
 * and its text version (`data-film`), and anything carrying `data-guide-terms` (the terms
 * table and paste-in replies on /start/, the agent-run records on /examples/).
 */
function stripMarked(html) {
  const open = /<([a-z][a-z0-9]*)\b[^>]*\sdata-(?:film|guide-terms)(?=[\s=>\/])[^>]*>/i;
  let out = html;
  for (let m = out.match(open); m; m = out.match(open)) {
    const tag = m[1].toLowerCase();
    const start = m.index;
    const tokens = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'gi');
    tokens.lastIndex = start + m[0].length;
    let depth = 1;
    let end = out.length;
    for (let t = tokens.exec(out); t; t = tokens.exec(out)) {
      depth += t[0][1] === '/' ? -1 : 1;
      if (depth === 0) { end = t.index + t[0].length; break; }
    }
    out = out.slice(0, start) + out.slice(end);
  }
  return out;
}
const MARKETING = new Set(['home', 'free', 'pro', 'start', 'about', 'examples', '404.html']);
const JARGON = /\b(?:handoff|load-bearing|decision underneath|interrogat\w*|preregister\w*|informed baseline|loaded (?:condition|method)|provenance|evidence gap)\b/gi;
for (const file of htmlFiles(DIST)) {
  const route = relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\/$/, '') || 'home';
  const html = readFileSync(file, 'utf8');
  if (/http-equiv="?refresh"?/i.test(html) && html.length < 2000) continue;
  const stops = [...html.matchAll(/<h([12])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
    .map((m) => visibleText(m[2]).trim())
    .filter((h) => h.endsWith('.'));
  if (stops.length) {
    failures.push({ route, rule: 'a heading ends in a full stop', decision: 'One product page, in plain words (2026-11-10)', hits: stops.slice(0, 4), count: stops.length });
  }
  if (MARKETING.has(route)) {
    const hits = [...visibleText(stripMarked(html)).matchAll(JARGON)].map((m) => m[0]);
    if (hits.length) {
      failures.push({ route, rule: 'guide or research jargon on a marketing page', decision: 'One product page, in plain words (2026-11-10)', hits: [...new Set(hits)].slice(0, 6), count: hits.length });
    }
  }
}

if (failures.length === 0) {
  console.log(`check-copy: ${RULES.length + 8} rules, no violations.`);
  process.exit(0);
}

console.error('\ncheck-copy failed. These are deliberate constraints, not style preferences.');
console.error('Each names the decision it enforces. See docs/decisions.md before changing a rule.\n');
for (const f of failures) {
  console.error(`  /${f.route}`);
  console.error(`    ${f.rule} (${f.count})`);
  if (f.decision) console.error(`    enforces: ${f.decision}`);
  if (f.hits.length) console.error(`    found: ${f.hits.join(' | ')}`);
  console.error('');
}
process.exit(1);
