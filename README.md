# GreenSquare website

Production source for [greensquare.ai](https://www.greensquare.ai/).

The site is built with Astro and uses a small React island for email capture. It includes the public product pages, the Frame sign-up, the Frame Pro early access list and the published benchmark evidence.

## Product architecture

- **GreenSquare AI** is the company, a registered Australian business.
- **Frame** is the free product: a six-page PDF a reader attaches to a chat in their own AI account, sent by email once they confirm their address.
- **Frame Pro** is the future paid product. It is in development and has an early access list at `/pro/`.
- **Decision Brief** is the output planned for Frame Pro. Frame does not produce one.

Earlier product names are retired from marketing surfaces. Frozen evidence remains unchanged, and the benchmark carries the required historical naming disclosure.

## Run locally

```bash
npm ci
npm run dev
```

Astro serves the site at `http://localhost:4321/`.

## Validate

```bash
npm run build
npm run preview
```

The production build is written to `dist/`. The build also runs `scripts/check-copy.mjs`.

## Structure

- `src/pages/` contains the public routes and legal pages.
- `src/components/` contains navigation, footer, product demonstration and email capture.
- `src/data/` and `src/lib/benchmark.ts` contain the published benchmark record and guarded accessor layer. `src/data/brief-excerpt.ts`, `src/data/products.ts`, `src/data/offer.ts` and `src/data/operator.ts` hold the quoted Decision Brief, the products, the offer and the operator, each stated once.
- `src/styles/` contains the active design tokens and global styles.
- `api/` contains the sign-up functions and `api/_files/frame.pdf`, the PDF they send.
- `evidence/preregistration/` contains the frozen public study inputs.

## Deploy

Vercel deploys `main` to [greensquare.ai](https://www.greensquare.ai/). Pull requests receive preview deployments.

This repository is public. Add only production website source and material intentionally published as evidence.
