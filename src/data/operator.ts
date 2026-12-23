/**
 * The accountable operator, in one place.
 *
 * Every page that names who runs the site reads from here, so the legal pages, the
 * About page and the footer cannot drift apart.
 */
export const operator = {
  /** Registered business name, supplied by the operator on 10 September 2026. */
  businessName: 'GreenSquare AI',
  tradingName: 'GreenSquare AI',
  location: 'Sydney, Australia',
  email: 'hello@greensquare.ai',

  get legalLine() {
    return `${this.businessName} is a registered Australian business based in ${this.location}.`;
  },
} as const;
