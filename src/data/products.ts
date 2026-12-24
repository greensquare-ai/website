/**
 * The products, as Home lists them. A new product is one more entry here and one more section
 * on /product/, and the menu does not change.
 */
export interface Product {
  /** Also the section's address on /product/. */
  id: string;
  name: string;
  /** What can be had today, in the words the page shows. */
  status: string;
  line: string;
  /** Which drawing ProductPicture.astro shows. */
  picture: 'question' | 'documents';
}

export const products: Product[] = [
  {
    id: 'frame',
    name: 'Frame',
    status: 'Free, available now',
    line: 'Six questions about your decision, then a one-page summary with the one thing to check first.',
    picture: 'question',
  },
  {
    id: 'frame-pro',
    name: 'Frame Pro',
    status: 'Coming soon',
    line: 'Six agents to do the analysis, write the paper, build the deck, plan the delivery and check the work.',
    picture: 'documents',
  },
];
