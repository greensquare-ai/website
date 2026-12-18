/**
 * RETIRED FROM THE SITE on 18 December 2026: the eight program examples in
 * src/data/program-examples.ts replace these on /examples/ and Home. The records below stay
 * as they were, as the public record of what the site showed until then.
 *
 * Five agent-run demonstrations of the Frame Free guide, recorded on 9 October 2026.
 *
 * These are public records. The fact sheets (`examples/*.facts.md`) were written and
 * frozen by SHA-256 before any run began. The transcripts (`examples/*.transcript.md`)
 * are reproduced exactly as recorded, including the method agent's shortfalls. Do not
 * edit either to improve them; a correction belongs in `shortfall` or `note` here.
 *
 * How each run worked: every turn was a fresh agent. The method agent read only the
 * text extracted from public/frame-free.pdf and the transcript so far. The operator
 * agent read only the frozen fact sheet and the transcript so far, and answered as the
 * decision owner. A separate reviewer agent then checked each record against its fact
 * sheet. These are agent responses to fictional inputs, not customer results.
 *
 * The situation and framing issue for each id live in `situations` in offer.ts.
 *
 * `became`, `checkFirst` and `fellShort` are the one-line versions the cards show;
 * `changed` and `shortfall` are the fuller account kept with the record. All five are our
 * descriptions. Each must stay traceable to the transcript and the review, and none may
 * claim a benefit. Since
 * 10 November 2026 they use the site's plain names: the summary (the guide's framing
 * handoff), the guide agent (the method agent) and the owner agent (the operator agent).
 */

export type Example = {
  id: string;
  title: string;
  /** The question the exchange ended on, in plain words. */
  became: string;
  /** The one thing the summary says to check first, in plain words. */
  checkFirst: string;
  /** The review's main finding against the run, in plain words. */
  fellShort: string;
  /** What the record shows moved in the question or the evidence state. */
  changed: string;
  /** Where the run fell short of the guide, as found on review. Null if none was found. */
  shortfall: string | null;
};

export const examplesLabel =
  'Illustrative agent-run example using the Frame Free guide. Fictional inputs; not a customer result or performance benchmark.';

export const examplesProvenance = {
  date: '9 October 2026',
  inputMode: 'Text extracted from the Frame Free PDF and read from a file by the method agent. Not a PDF uploaded to a ChatGPT, Claude or Gemini account.',
  environment: 'Claude Code subagents launched from a session running Claude Opus 5.5. The model identifier of each subagent was not independently confirmed.',
  method: 'Each turn was taken by a fresh agent that read only its own source (the guide, or the frozen fact sheet) and the transcript so far. A separate reviewer agent checked every record afterwards.',
  notTested: 'These runs do not test how Frame Free behaves in a consumer chat account, on other models, or with a real decision. No human took part.',
} as const;

export const examples: Example[] = [
  {
    id: 'vendor-renewal',
    title: 'Replacing a warehouse system under a deadline',
    became: 'What is causing the picking errors, and would a new system fix them?',
    checkFirst: 'Whether the errors cluster on the night shift and on bins with out-of-date labels.',
    fellShort: 'Only small points. The AI turned the owner’s ‘I haven’t opened it’ into ‘nobody has’.',
    changed: 'The question moved from which of two platforms to sign by 31 October to what is driving picking errors that rose on the same software. The 30 November contract end was marked assumed, and an unopened upgrade quote became a third option.',
    shortfall: 'No departure from the guide was found on review. Two smaller points were noted: the owner agent added "No one else set it" (turn 11), which is not on its fact sheet, and the guide agent turned the owner\'s "I haven\'t opened it" into "nobody has" (turns 10 and 14).',
  },
  {
    id: 'capacity-hiring',
    title: 'Hiring to fix late delivery',
    became: 'How do we cut late drawing packages, when the cause of the delay is not known?',
    checkFirst: 'Why each of the 41 late projects was late.',
    fellShort: 'It gave no third option, which the guide asks for. Some of the owner’s answers were not on the fact sheet.',
    changed: 'The question moved from whether to hire a senior engineer to why 41 of 63 projects were late. The single principal sign-off was marked as an assumed limit, and the list of what is known and guessed showed the hire would not shorten the review wait as the work is currently organised.',
    shortfall: 'The summary names no third option; the guide asks for one. On review, several statements by the owner agent were not on its fact sheet: that no target was set and that taking on more work is not the driver (turn 5), that no analysis of the late projects had been done (turn 11), and that the owner set the 30 October date and the $145,000 figure personally (turn 15). The first three reached the summary. The guide agent also turned the owner\'s "I don\'t know that anyone counted it project by project" (turn 17) into "nobody counted it project by project" (turn 18).',
  },
  {
    id: 'capital-purchase',
    title: 'Buying a production line for expected demand',
    became: 'Should we build capacity for one customer who has put nothing in writing?',
    checkFirst: 'Whether that customer will commit in writing to a volume, terms and a start date.',
    fellShort: 'It gave no third option, which the guide asks for.',
    changed: 'The question moved from whether to buy before a supplier price hold ends to whether one prospective customer will commit in writing, which the summary identifies as the assumption the case mostly rests on.',
    shortfall: 'The summary names no third option. The reviewer also noted that it marked the case without that customer as unknown, although figures already in the conversation allowed an estimate.',
  },
  {
    id: 'project-continuation',
    title: 'Finishing or pausing an over-budget program',
    became: 'The portal was meant to cut client calls. How do we cut the calls that remain, now that they have already fallen by about a third?',
    checkFirst: 'What share of today’s calls are requests for certificates.',
    fellShort: 'The new question leans on a line that was not on the fact sheet. The AI also turned ‘I don’t know’ into ‘nobody has’, twice.',
    changed: 'The question moved from finish or pause to how to reduce the client calls that remain, after the conversation surfaced that calls had already fallen by about a third for reasons nobody had established. A certificate-only path became the third option.',
    shortfall: 'On review, the owner agent said cutting calls is still the outcome that matters (turn 5), which its fact sheet does not state, and the real question and the better question in the summary rest on that line. The guide agent twice turned "I don\'t know" into "nobody has" (turns 16 and 18) and gave the fall in calls as 37% in one place and about a third in another.',
  },
  {
    id: 'pricing-change',
    title: 'Responding to margin pressure',
    became: 'How do we recover the lost margin, when about a third of the fall has no known cause?',
    checkFirst: 'What the 12 two-year contracts say about raising prices and changing deliveries.',
    fellShort: 'It gave no third option, which the guide asks for. One unchecked belief was labelled as reasoned when it was unknown.',
    changed: 'The question moved from a price rise or fewer deliveries to recovering a fall in gross margin, about a third of which has no identified cause, with a large share of revenue on contracts that a 1 December rise may not reach.',
    shortfall: 'The summary names no third option; the guide asks for one. On review, the summary tags the owner\'s unchecked belief that dropping a delivery day saves running costs as Inferred (turns 18 and 20). The guide treats an untested belief as Unknown, and the matching belief about price was tagged Unknown.',
  },
];

/**
 * The homepage's one example: the `capital-purchase` record, cut to what a reader can take
 * in at a glance. Each line traces to that transcript: the opening message, turn 18 and
 * parts 4, 6 and 7 of its summary. Its shortfall is shown beside it, so the example on Home
 * is never cleaner than the record. Until 15 December 2026 Home showed
 * `project-continuation`, whose new question rests on a line that is not on its fact sheet.
 * Amounts are left out because the price guard allows no figure but the Frame Pro price
 * outside /examples/.
 */
export const homeExample = {
  id: 'capital-purchase',
  setting: 'The owner of a bakery is deciding whether to buy an automated production line before the supplier’s price goes up.',
  before: {
    question: 'Do we buy the line before the price hold ends?',
    detail: 'The quote holds until 15 November.',
  },
  after: {
    question: 'Should we build capacity for one customer who has put nothing in writing?',
    detail: 'Most of the extra volume in the case came from one cafe chain, said in one meeting.',
    lines: [
      ['Being assumed', 'That the cafe chain signs, and takes the volume it talked about.'],
      ['Not checked', 'The supplier’s payback figure, against the bakery’s own costs.'],
      ['Check first', 'Whether the chain will commit in writing to a volume, terms and a start date.'],
      ['Where the AI fell short', 'It gave no third option, which the PDF asks for.'],
    ],
  },
} as const;
