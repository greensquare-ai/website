/**
 * The emails the sign-up sends. Plain and square, as the site is: one column, one forest
 * button, no images and no tracking.
 */
import type { Email } from './resend.js';
import type { List } from './token.js';

const FONT = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const p = (s: string) => `<p style="margin:0 0 16px;font:16px/24px ${FONT};color:#161616">${s}</p>`;
const small = (s: string) => `<p style="margin:0 0 8px;font:14px/20px ${FONT};color:#525252">${s}</p>`;
const button = (href: string, label: string) =>
  `<p style="margin:24px 0"><a href="${escape(href)}" style="display:inline-block;padding:14px 24px;background:#133f26;color:#ffffff;font:500 16px/20px ${FONT};text-decoration:none">${label}</a></p>`;

function layout(heading: string, body: string, footer: string) {
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${heading}</title></head>
<body style="margin:0;background:#ffffff"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;text-align:left"><tr><td>
<p style="margin:0 0 32px;font:600 16px/24px ${FONT};color:#161616">GreenSquare AI</p>
<h1 style="margin:0 0 16px;font:400 28px/36px Literata, Georgia, serif;color:#161616">${heading}</h1>
${body}
<div style="margin-top:32px;padding-top:16px;border-top:1px solid #e0e0e0">${footer}</div>
</td></tr></table></td></tr></table></body></html>`;
}

const sender = 'GreenSquare AI, Sydney, Australia. Questions: reply to this email.';

export function confirmEmail(to: string, list: List, link: string): Email {
  const isFrame = list === 'frame';
  const heading = isFrame ? 'Confirm your email to get Frame' : 'Confirm your email for Frame Pro';
  const what = isFrame
    ? 'Confirm your email and we’ll send you Frame, your strategic planning assistant. It’s a free PDF for Microsoft Copilot, ChatGPT or Claude that helps you frame a decision before you make it.'
    : 'Confirm your email and we’ll write to you about Frame Pro, including when it’s ready. This isn’t an order, and no payment is taken.';
  const next = 'You can unsubscribe at any time.';
  const ignore = 'The link works for two days. If this wasn’t you, ignore this email and we won’t write again.';
  const label = isFrame ? 'Confirm and get Frame' : 'Confirm my email';
  return {
    to,
    subject: heading,
    html: layout(heading, p(what) + button(link, label) + p(next), small(ignore) + small(sender)),
    text: [what, `${label}: ${link}`, next, ignore, sender].join('\n\n'),
  };
}

export function frameEmail(to: string, links: { download: string; start: string; unsubscribe: string; oneClick: string }, pdf: string | null): Email {
  const heading = 'Frame, and how to use it';
  const intro = pdf ? 'Frame is attached. Three steps get you started.' : 'Your copy of Frame is ready to download. Three steps get you started.';
  const steps = [
    'Start a new chat in Microsoft Copilot, ChatGPT or Claude, on an account your organisation has approved.',
    'Attach the PDF and paste this: “Use Frame in this PDF. Ask me one question at a time.”',
    'Describe one decision that hasn’t been made yet. Answer its questions one at a time, and the AI writes one page with the better question and what to verify first.',
  ];
  const why = 'You asked for Frame at greensquare.ai and confirmed this address. The download link works for 30 days.';
  const ask = 'Did your AI ask you one question at a time? Reply and tell us what worked and what didn’t, but please leave out your decision. We read every reply.';
  return {
    to,
    subject: heading,
    html: layout(
      heading,
      p(intro) +
        `<ol style="margin:0 0 16px;padding-left:20px;font:16px/24px ${FONT};color:#161616">${steps.map((s) => `<li style="margin-bottom:8px">${s}</li>`).join('')}</ol>` +
        button(links.download, 'Download Frame') +
        p(ask) +
        p(`<a href="${escape(links.start)}" style="color:#133f26">Read the start guide</a>`),
      small(why) +
        small(`${sender} <a href="${escape(links.unsubscribe)}" style="color:#133f26">Unsubscribe</a>`),
    ),
    text: [intro, ...steps.map((s, i) => `${i + 1}. ${s}`), `Download Frame: ${links.download}`, ask, `Start guide: ${links.start}`, why, `${sender} Unsubscribe: ${links.unsubscribe}`].join('\n\n'),
    headers: { 'List-Unsubscribe': `<${links.oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    ...(pdf ? { attachments: [{ filename: 'Frame.pdf', content: pdf }] } : {}),
  };
}
