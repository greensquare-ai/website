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

export const shortVersion =
  'The bank’s home loan system is 17 years old, and borrowers wait nine days for a decision, against three at its closest rival. The board has twice deferred spending $23 million to replace it. Half the directors accept the benefits but would rather spend the money elsewhere while the old system still works. Should the bank keep, fix or replace the system, and what would another year of waiting cost?';

export const summaryParts: SummaryPart[] = [
  {
    question: 'What exactly are you deciding, and why now?',
    part: 'The decision you started with, and why now',
    text: 'Approve $23 million to replace the home loan system. The board’s second deferral has sent management back to write a third paper.',
  },
  {
    question: 'What underlying problem is this decision meant to solve?',
    part: 'The real question',
    text: 'The bank would still have slow loans and rising upkeep. What would another year of that cost?',
  },
  {
    question: 'What other option have you not seriously considered, including doing nothing?',
    part: 'The option nobody had considered',
    text: 'Spend less and fix the worst of the old system. The paper should also show the cost of keeping it, which the board has chosen twice by deferring.',
  },
  {
    question: 'Which single assumption would change the decision if it proved wrong?',
    part: 'The assumption everything rests on',
    text: 'Waiting costs the bank more than acting. If that’s wrong, there is no case for paying this year.',
  },
  {
    question: 'Which deadlines, budgets or stakeholder positions are verified, and which are assumed?',
    part: 'What is fixed, and what is assumed',
    limits: [
      { status: 'Verified', text: 'The spend needs board approval.' },
      { status: 'Assumed', text: 'The whole system has to be replaced. Nobody has priced a smaller fix.' },
      { status: 'Assumed', text: 'The work would take two years. No supplier has committed to that.' },
    ],
  },
  {
    question: 'What is fact, what is analysis, what is hypothesis, and what is still an open question?',
    part: 'What is known, and what is guessed',
    evidence: [
      { label: 'Verified fact', text: 'The system is 17 years old; 30 staff retype loan details by hand; borrowers wait nine days for a decision, and the closest rival takes three.' },
      { label: 'Our analysis', text: 'Borrowers wait six days longer than they would at that rival.' },
      { label: 'Working hypothesis', text: 'Upkeep will keep rising, because it has risen every year.' },
      { label: 'Open question', text: 'What the old system costs each year in full.' },
    ],
  },
];

export const checkFirst = 'Which costs the bank would avoid by starting this year. If they are small, the bank may be able to wait.';
