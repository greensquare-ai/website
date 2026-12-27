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
    line: 'Your strategic planning assistant. It helps you frame a decision before you make it, and gives you one page with the better question and the one thing to check first.',
    picture: 'question',
  },
  {
    id: 'frame-pro',
    name: 'Frame Pro',
    status: 'Coming soon',
    line: 'It will help you decide on a strategy, plan how to carry it out, then deliver it, with a suite of agents to help at each stage. The plan will help you win approval or, if you don’t need it, show what delivery will take.',
    picture: 'documents',
  },
];
