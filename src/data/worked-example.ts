/**
 * The bank's summary: page 5 of the Frame PDF (api/_files/frame.pdf), word for word, beside the
 * question that fills each part. The bank is the one in the board paper case. The PDF's source
 * is in the private greensquare-ops repository: change the words there first, then here.
 */
export interface SummaryPart {
  /** The question Frame asks. */
  question: string;
  /** The part of the summary its answer fills. */
  part: string;
  text?: string;
  limits?: { status: 'Verified' | 'Assumed'; text: string }[];
  evidence?: { label: string; text: string }[];
}

export const executiveSummary =
  'The bank’s home loan system is 17 years old, and borrowers wait nine days for a decision, against three at its closest rival. The board has twice deferred spending $23 million to replace it. Half the directors accept the benefits but would rather spend the money elsewhere while the old system still works. Should the bank keep, fix or replace the system, and what would another year of waiting cost?';

export const summaryParts: SummaryPart[] = [
  {
    question: 'What exactly are you deciding, and why now?',
    part: 'The decision, and why now',
    text: 'Approve $23 million to replace the home loan system. The board has deferred it twice, and management is preparing a third paper.',
  },
  {
    question: 'What underlying problem is this decision meant to solve?',
    part: 'The underlying problem',
    text: 'Loan decisions are slow and upkeep costs are rising. No paper has shown what another year of waiting would cost.',
  },
  {
    question: 'What other option have you not seriously considered, including doing nothing?',
    part: 'The option not yet considered',
    text: 'Fix the most serious problems in the old system for less. The paper should also show the cost of keeping it, which is what each deferral has meant.',
  },
  {
    question: 'Which single assumption would change the decision if it proved wrong?',
    part: 'The critical assumption',
    text: 'Waiting costs the bank more than acting now. If not, the investment can wait.',
  },
  {
    question: 'Which deadlines, budgets or stakeholder positions are verified, and which are assumed?',
    part: 'Constraints',
    limits: [
      { status: 'Verified', text: 'The investment needs board approval.' },
      { status: 'Assumed', text: 'A full replacement is needed. No smaller fix has been costed.' },
      { status: 'Assumed', text: 'The work would take two years. No supplier has committed to that.' },
    ],
  },
  {
    question: 'What is fact, what is analysis, what is hypothesis, and what is still an open question?',
    part: 'Facts, hypotheses and open questions',
    evidence: [
      { label: 'Verified fact', text: 'The system is 17 years old; 30 staff retype loan details by hand; borrowers wait nine days for a decision, and the closest rival takes three.' },
      { label: 'Our analysis', text: 'Borrowers wait six days longer than they would at that rival.' },
      { label: 'Working hypothesis', text: 'Upkeep costs will keep rising, as they have every year.' },
      { label: 'Open question', text: 'The full annual cost of the old system.' },
    ],
  },
];

export const verifyFirst = 'Which costs the bank would avoid by starting this year. If they are small, there may be a case for waiting.';
