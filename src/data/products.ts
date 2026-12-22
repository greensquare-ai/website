/**
 * The products, as Home and /product/ list them. A new product is one more entry here: it
 * gets its own tile and its own page, and the menu does not change.
 */
export interface Product {
  id: string;
  name: string;
  /** What can be had today, in the words the page shows. */
  status: string;
  available: boolean;
  /** One line for Home. */
  line: string;
  /** What it does and what comes back, for /product/. */
  detail: string;
  href: string;
  link: string;
}

export const products: Product[] = [
  {
    id: 'frame',
    name: 'Frame',
    status: 'Free, available now',
    available: true,
    line: 'Sets up the decision. The AI asks six questions before it answers.',
    detail: 'You attach a PDF to a chat and describe one decision. The AI asks six questions, one at a time, then writes a short summary that names the one thing to check first.',
    href: '/free/',
    link: 'See how Frame works',
  },
  {
    id: 'frame-pro',
    name: 'Frame Pro',
    status: 'Coming soon',
    available: false,
    line: 'Builds the work. Six agents take the decision from strategy to sign-off to delivery.',
    detail: 'Six agents are being built to carry on from there: the analysis, the workbook, the board paper, the deck, the delivery plan and the final check.',
    href: '/pro/',
    link: 'See Frame Pro',
  },
];
