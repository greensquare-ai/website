# GreenSquare public-site contract

This repository contains the production GreenSquare AI website and intentionally public benchmark evidence.

## Scope

- Keep changes limited to the public website, acquisition flow, legal pages and published benchmark.
- Do not add internal strategy, roadmaps, pricing experiments, price reasoning, judgement-system source or private design guidance.
- Treat `evidence/preregistration/` and `src/data/demonstrations/` as evidence records. Do not rewrite frozen material to match later product language.
- Internal reasoning and product artefacts belong in the private `greensquare-ops` repository.

## Production rules

- Use Australian English and the established restrained, evidence-led voice.
- Do not invent benchmark figures, testimonials, prices, availability dates or performance claims. No price is published: Frame Pro is coming soon (17 December 2026; the A$149 price of 15 December is no longer shown).
- Keep colour and typography changes in `src/styles/tokens-v2.css`. The design is IBM Carbon's structure in GreenSquare AI's style (docs/decisions.md, 22 December 2026): Literata for h1 and h2, IBM Plex Sans for the rest, IBM Plex Mono for labels and figures; Carbon greys, square corners and flat layers; forest is the only clickable colour; the leaf marks evidence and status and nothing else; in drawings and exhibits, grey is the background and `--v-mark` is the one thing to look at (24 December 2026).
- The menu is Product, Case studies, About and Get Frame, whatever the number of products. `/product/` holds everything about Frame; `/free/` forwards to it (23 December 2026). A new product is an entry in `src/data/products.ts` for the home page tiles, and a page of its own. No section on a marketing page describes the business, its registration or privacy; those belong on About and in the footer (docs/decisions.md, 22 December 2026).
- Reuse the active V2 components and styles rather than creating a parallel design system.
- The PDF is `api/_files/frame.pdf`, built in `greensquare-ops`. It ships with the functions and is never placed in `public/`. The example on `/product/` (`src/data/worked-example.ts`) quotes it word for word, so the two change together.
- Validate with `npm run build` before merging. It compiles the site and runs the editorial guards. After a change to `api/`, the form or `/confirm/`, also run `node qa/check-signup.mjs`.
- The Resend account is shared with an unrelated site and stays on its free plan. Send only from greensquare.ai, never touch another domain in the account, and keep the daily hold in `api/_lib/resend.ts`. Outside production the form emails only the addresses in `SIGNUP_TEST_EMAILS`.

## Product naming

- Company: **GreenSquare AI**.
- Product: **Frame**.
- The free product is called **Frame**. "Frame Free" is its old name, guarded by the copy check: it survives only in internal names such as analytics events and files (22 December 2026).
- Paid product: **Frame Pro**, in development and coming soon, with an early access list at `/pro/`. Its sale date is not decided. The six agents in `src/data/agents.ts` are shown as planned and illustrative; only Frame is available, and no agent is tested. The site names Microsoft Copilot, ChatGPT and Claude as the AIs Frame works in, and not Gemini (owner, 19 December 2026).
- Output: **Decision Brief**.
- A bare **GreenSquare** is a retired product name and is guarded. `GreenSquare AI` is the only permitted form of the word; the guard is a negative lookahead on ` AI`, so do not simplify it.
- **Frame** names the product and nothing else. It is not a method step: the first step is **Clarify**.
- Earlier customer-facing product names are retired. They may appear only inside frozen evidence or a compact historical naming disclosure on the research record.
- Research describes the tested third arm as the **loaded condition**, which names what was supplied rather than which product supplied it. The benchmark predates Frame, so no arm may be labelled with a current product name. It must also state that the study is not a test of Frame or Frame Pro.

## Before editing `/benchmark`

- Figures come from accessors in `src/lib/benchmark.ts`. Do not type result counts into a page or perform result arithmetic in a template.
- `assertInvariants()` runs at module scope. Fix the source data, not the guard.
- The composite is a per-check minimum, not a per-run conjunction. It must render with its provenance line.
- The run window is unverified and must not be claimed.
- All 45 transcripts exist but are not published. Do not imply they are absent.
- Keep all 18 protocol deviations and all eight limitations in the public record.
- Keep the historical naming disclosure with the study design.
