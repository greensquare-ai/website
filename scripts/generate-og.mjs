/**
 * Generate a platform-compatible social preview.
 * Source stays editable SVG; emitted PNG is generated at build time.
 *
 * 16 December 2026: forest ground, the white lockup master from the brand kit
 * (public/assets/gs-lockup-white.svg, outlined, so no font is needed for the wordmark),
 * hairline rules and one lime leaf. Text stays in Arial/Helvetica, the faces every build
 * machine has, so the preview renders the same locally and on Vercel.
 */
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const output = new URL('../public/assets/og-image-v2.png', import.meta.url);
const lockup = await readFile(new URL('../public/assets/gs-lockup-white.svg', import.meta.url), 'utf8');
const lockupInner = lockup.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
/* The filled bottom-left leaf of the mark, as the site uses it for bullets and markers. */
const leaf = 'M44.0112 49.7146C43.6702 60.5272 45.5647 72.4685 42.337 80.0914 39.256 87.3673 32.8386 92.9082 23.5616 93.4855 15.9567 93.9591 8.20218 93.1315 0.241299 93.4855 0.394853 84.7758-0.369926 77.5069 0.241299 69.4483 0.967191 59.8781 7.9868 52.7039 16.3854 50.4335 23.769 48.4343 34.7321 50.4375 44.0112 49.7146Z';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#133f26"/>
  <svg x="96" y="84" width="342" height="36" viewBox="0 0 890 94">${lockupInner}</svg>
  <rect x="96" y="168" width="1008" height="1" fill="#ffffff" fill-opacity="0.2"/>
  <text x="93" y="258" fill="#ffffff" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="62" letter-spacing="-1.5">Have AI test your decision</text>
  <text x="93" y="332" fill="#ffffff" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="62" letter-spacing="-1.5">before the steering</text>
  <text x="93" y="406" fill="#ffffff" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="62" letter-spacing="-1.5">committee does</text>
  <rect x="96" y="470" width="1008" height="1" fill="#ffffff" fill-opacity="0.2"/>
  <g transform="translate(96 531) scale(0.42) translate(0 -49.5)"><path d="${leaf}" fill="#dff49f"/></g>
  <text x="128" y="550" fill="#ffffff" fill-opacity="0.86" font-family="Arial,Helvetica,sans-serif" font-size="26">Frame: a free six-page PDF for the AI you already use.</text>
  <text x="1104" y="550" text-anchor="end" fill="#dff49f" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="700">greensquare.ai</text>
</svg>`;
await mkdir(new URL('../public/assets/', import.meta.url), { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(fileURLToPath(output));
console.log('Generated /assets/og-image-v2.png (1200×630)');
