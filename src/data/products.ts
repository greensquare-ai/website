/**
 * The products, as Home and /product/ list them. A new product is one more entry here: it
 * gets its own tile on Home, its own row on /product/ and its own page, and the menu does
 * not change.
 */
export interface Product {
  /** Also the row's address on /product/. */
  id: string;
  name: string;
  /** What can be had today, in the words the page shows. */
  status: string;
  /** One line for Home. */
  line: string;
  /** One line for its row on /product/, then what a reader gets. */
  lead: string;
  facts: string[];
  /** Which drawing ProductPicture.astro shows on Home. */
  picture: 'question' | 'documents';
  action: { label: string; href: string; primary?: boolean };
  link?: { label: string; href: string };
}

export const products: Product[] = [
  {
    id: 'frame',
    name: 'Frame',
    status: 'Free, available now',
    line: 'Six questions find the real decision and the one thing to check first, before any work starts.',
    lead: 'Finds the real decision, and the one thing to check first.',
    facts: ['Six questions, one at a time', 'A one-page summary', 'A six-page PDF you attach to a chat'],
    picture: 'question',
    action: { label: 'Get Frame', href: '/#get-frame', primary: true },
    link: { label: 'How Frame works', href: '/free/' },
  },
  {
    id: 'frame-pro',
    name: 'Frame Pro',
    status: 'Coming soon',
    line: 'Six agents take the decision from strategy to sign-off to delivery.',
    lead: 'Carries the decision from strategy to sign-off to delivery.',
    facts: ['Strategy and Excel', 'Board paper and Presentation', 'Program delivery and QA'],
    picture: 'documents',
    action: { label: 'Request early access', href: '/pro/' },
  },
];
