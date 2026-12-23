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
    line: 'Six questions find the real decision and the one thing to check first, before any work starts.',
    picture: 'question',
  },
  {
    id: 'frame-pro',
    name: 'Frame Pro',
    status: 'Coming soon',
    line: 'Six agents take the decision from strategy to sign-off to delivery.',
    picture: 'documents',
  },
];
