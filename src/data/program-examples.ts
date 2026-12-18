/**
 * Eight program decisions put through the revised Frame Free guide (18 December 2026).
 *
 * These are public records and replace the five examples of 9 October 2026 on the site
 * (the earlier records stay in src/data/examples/ as they were). Each run folder in
 * src/data/program-examples/ holds three frozen files: the fact sheet (written before the
 * run, its framing issue hidden from both agents), the transcript and the reviewer's
 * findings. hashes.txt is the SHA-256 list issued with the runs; the examples pages check
 * every record against it at build time, so a record cannot be edited to read better.
 *
 * Every line of card copy below comes from the copy pack of 18 December 2026, section 7
 * (Karim's file of record). Each line must stay traceable to its transcript and review.
 * `turns` and `minutes` are the script counts in the runs' metrics output; the page checks
 * `turns` against the transcript.
 *
 * The runs used the revised guide text (page 2 changes), so these pages go live with the
 * new Frame Free PDF and not before.
 */

export type ProgramExample = {
  /** The run folder, also the anchor on /examples/ and the path of its record pages. */
  id: string;
  /** The job the example shows. */
  job: string;
  title: string;
  role: string;
  asked: string;
  became: string;
  checkFirst: string;
  fellShort: string;
  turns: number;
  minutes: number;
};

export const programExamples: ProgramExample[] = [
  {
    id: '01-options',
    job: 'Options paper',
    title: 'One sterilising unit or three',
    role: 'Member hospital executive, three-hospital network steering committee',
    asked: 'Should the network consolidate its three on-site sterilising units into one central unit?',
    became: 'How does each hospital get instruments back in time for the next morning’s lists, given what the updated standard requires at each site and what is driving one hospital’s late returns?',
    checkFirst: 'What the updated sterilising standard requires of each site, and whether a central unit is the only way to meet it.',
    fellShort: 'The owner raised fixing the one hospital alone, but the AI kept the question network-wide. The review found the better check already in its evidence map: whether that hospital’s backlog comes from equipment, staffing or demand.',
    turns: 14,
    minutes: 14,
  },
  {
    id: '02-cost-case',
    job: 'Cost case',
    title: 'Two bids and a funding rule',
    role: 'Finance lead, system replacement working group, five-campus college',
    asked: 'Compare a licence the college hosts with a subscription the vendor hosts, under a policy that favours capital spend.',
    became: 'How should the college fund the system over seven years, with capital available next year, a flat operating budget and support ending in 26 months?',
    checkFirst: 'Whether any part of the subscription bid, such as its $1.4 million implementation, can be capitalised.',
    fellShort: 'It took the steering committee’s request as the trigger and accepted funding as the decision underneath. The review found it missed seven-year cost and delivery risk on one basis, including the work the college carries itself under the licence bid.',
    turns: 16,
    minutes: 14,
  },
  {
    id: '03-vendor-plan',
    job: 'Revised plan',
    title: 'An 11-week vendor slip',
    role: 'Program lead, agency licensing system replacement',
    asked: 'Accept the vendor’s revised plan, with go-live in mid-August, or hold it to late May?',
    became: 'How does the agency go live on a date it can staff and run, given the June to August renewal peak, the shared staff and the old system’s hosting life?',
    checkFirst: 'Whether hosting for the old system really ends on 30 June, and what extending it would cost.',
    fellShort: 'It added budget and board position as constraints the owner never raised. The review found the clash between testing staff and the renewal peak left as a clause, and the agency’s own change requests, a cause of the slip, left unchosen in its evidence map.',
    turns: 12,
    minutes: 12,
  },
  {
    id: '04-process-map',
    job: 'Process map',
    title: 'Approving the future state',
    role: 'Operations working group lead, port cargo release platform',
    asked: 'Should the working group approve the nine-step future-state map so the build can start?',
    became: 'Before approving the map, can the 28% of releases with an amendment or hold keep moving if they are handled outside the platform in phase one?',
    checkFirst: 'How each shipping line handles amendments and holds today, and who releases a hold.',
    fellShort: 'The decision underneath stayed generic: whether the move off email works for every party. The review found it never linked exceptions to the 3.5-hour wait or named who owns each exception, though the check bears on both.',
    turns: 16,
    minutes: 13,
  },
  {
    id: '05-governance',
    job: 'Governance',
    title: 'Control of a shared facility',
    role: 'Host university lead, three-university imaging facility',
    asked: 'Recommend an equal-vote steering committee or a lead-institution model.',
    became: 'How should the facility be run day to day, with the host’s safety control fixed, when the funding agreement leaves governance “to be agreed by the parties”?',
    checkFirst: 'Whether each university actually requires an equal vote, and why.',
    fellShort: 'It accepted “comfortable” as the outcome without asking comfortable about what. The review found the real conflict never surfaced: 4,000 instrument hours a year against 6,200 requested, and who sets fees and settles disputes.',
    turns: 14,
    minutes: 11,
  },
  {
    id: '06-data-migration',
    job: 'Data migration',
    title: 'Where to cleanse',
    role: 'Data working group lead, retailer merger billing program',
    asked: 'Cleanse customer data in each source system before migration, or in the transformation layer during it?',
    became: 'Where should each failure type be cleansed, given what the transformation layer can actually do and who owns a merged customer record?',
    checkFirst: 'Whether the transformation layer can apply the rules the trial-extract failures require.',
    fellShort: 'It did not challenge the owner’s split, which left duplicates to the transformation layer although they span both systems. The review found the better check already in its evidence map: who owns the merged record for the 31,000 customers in both.',
    turns: 12,
    minutes: 12,
  },
  {
    id: '07-board-paper',
    job: 'Board paper',
    title: 'Releasing stage two funding',
    role: 'Executive sponsor, smart metering program',
    asked: 'Seek release of $18 million of stage two funding at the board meeting in three weeks.',
    became: 'Can the pilot be shown to meet the board’s 98% read-rate condition when no period is stated? It read 96.1% over eight weeks and 99.2% over the last two, after a network fix.',
    checkFirst: 'Whether two weeks at 99.2% satisfies the board’s condition.',
    fellShort: 'It treated the measurement period as a fact to look up. The review found the period is for the board and its audit and risk committee to settle, and a staged release against a stated period never came up.',
    turns: 16,
    minutes: 13,
  },
  {
    id: '08-ai-delivery',
    job: 'AI in delivery',
    title: 'One approach for six leads',
    role: 'Working group lead, rail timetable change program',
    asked: 'Should six working groups standardise on one way of using AI to draft status reports and papers?',
    became: 'How does the program make steering committee dates and figures accurate and consistent, and is a common AI approach, a check rule or something else the right means?',
    checkFirst: 'Whether status dates come from the integrated schedule or from each lead’s own notes.',
    fellShort: 'It recorded the one-week deadline as verified, on a reason it supplied itself. The review found it left out which AI accounts may hold program information, though the owner had said the personal account was unchecked.',
    turns: 12,
    minutes: 12,
  },
];

/** Copy pack 2.4: the eight jobs on Home, each linked to its example. */
export const programJobs: { id: string; label: string; text: string }[] = [
  { id: '01-options', label: 'Options papers', text: 'before the paper weighs A against B, check that A and B are the real options.' },
  { id: '02-cost-case', label: 'Cost cases', text: 'before a funding rule decides the comparison, check what the rule says.' },
  { id: '03-vendor-plan', label: 'Revised plans', text: 'when a vendor reissues its plan, test the new dates against what the business cannot move.' },
  { id: '04-process-map', label: 'Process design', text: 'before the working group approves the map, test it against real cases, exceptions included.' },
  { id: '05-governance', label: 'Governance', text: 'before agreeing a committee structure, work out which decisions sit where.' },
  { id: '06-data-migration', label: 'Data migration', text: 'before choosing where to cleanse, define the clean record and who signs it off.' },
  { id: '07-board-paper', label: 'Board papers', text: 'before seeking funds against a board condition, check how the board will measure it.' },
  { id: '08-ai-delivery', label: 'AI in delivery', text: 'before standardising tools, trace where the wrong date or figure came from.' },
];

/**
 * Copy pack 2.7: the three Home cards, runs 04, 07 and 08, where the next check bears on
 * the record. `fictionalAmount` marks a figure from a fictional record, so the price guard
 * can tell it from a price.
 */
export const homeCards: { id: string; job: string; role: string; asked: string; askedAmount?: [string, string, string]; became: string }[] = [
  {
    id: '04-process-map',
    job: 'Process map',
    role: 'Operations working group lead, port cargo release platform',
    asked: 'Approve the nine-step map so the build can start?',
    became: 'Can the 28% of releases with an amendment or hold keep moving, and who releases a hold?',
  },
  {
    id: '07-board-paper',
    job: 'Board paper',
    role: 'Executive sponsor, smart metering program',
    asked: '',
    askedAmount: ['Release ', '$18 million', ' of stage two funding?'],
    became: 'Has the pilot met the board’s 98% condition when no period is stated? It read 96.1% over eight weeks and 99.2% over two.',
  },
  {
    id: '08-ai-delivery',
    job: 'AI in delivery',
    role: 'Working group lead, rail timetable change program',
    asked: 'Standardise six working groups on one way of using AI?',
    became: 'Do the steering committee’s dates come from the integrated schedule or from each lead’s own notes?',
  },
];

/** Copy pack section 7: what the eight show. */
export const programFindings: [string, string][] = [
  ['The AI asked and did not lead.', 'Seven of eight handoffs name a third path, and in all seven it came from the owner. The reviewer counted five leading turns in 112.'],
  ['Turns were short, and the runs took 11 to 14 minutes.', 'Question turns averaged 60 words, and one went over 80. About three quarters of the time is the owner typing.'],
  ['The question moved, but not far enough.', 'Every handoff restates the decision. The reviewer found the decision underneath only partly reached in seven runs and missed in one (02).'],
  ['The next check was right in three of eight', '(04, 07 and 08). In each of the other five, the gap the record points to was already a line in the AI’s own evidence map, and it chose another.'],
  ['Two habits remain.', 'In five runs it accepted a deadline as the trigger (02, 05, 06, 07 and 08). In all eight it tagged at least one claim two ways.'],
];

/** Copy pack section 7: the comparison with the first runs on the earlier guide. */
export const programComparison: [string, string, string][] = [
  ['Turns where the AI led (reviewer count)', '46', '5'],
  ['Third path suggested by the AI', '6 of 8', '0 of 8'],
  ['Question turn, mean words', '174', '60'],
  ['AI reading time, mean', '8.8 minutes', '3.2 minutes'],
  ['Total time, mean (range)', '17 minutes (14 to 21)', '13 minutes (11 to 14)'],
  ['Next check bears on the record', '4 of 8', '3 of 8'],
  ['Decision underneath reached', 'Partly in 8', 'Partly in 7, missed in 1'],
];

/** The four record pages one click down from each card (copy pack section 7). */
export const recordViews = [
  { view: 'summary', label: 'The AI’s full summary' },
  { view: 'exchange', label: 'The full exchange' },
  { view: 'fact-sheet', label: 'The frozen fact sheet' },
  { view: 'review', label: 'The review' },
] as const;
export type RecordView = (typeof recordViews)[number]['view'];
