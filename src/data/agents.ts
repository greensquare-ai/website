/**
 * The six Frame Pro agents, as the site shows them. This one file is where the roster changes.
 *
 * 22 December 2026 (decision register rows 15, 16, 74 and 96): Frame sets up the decision; six
 * agents, one per job, carry it through to delivery. 24 December 2026: grouped by what the
 * reader needs done, so no group shares a name with an agent and QA has a group of its own.
 *
 * 27 December 2026: the groups are the three stages of the work, decide, plan and deliver, so an
 * agent that works in two of them (Program delivery) has a job in each.
 *
 * 28 December 2026: /product/ shows each stage as the question it answers and the documents that
 * answer it (`proStages`). The agents' names stay on /pro/.
 *
 * Every agent is planned and none is tested. The lines say what an agent is being built to do,
 * not what it has been shown to do.
 */
export type GroupId = 'decide' | 'plan' | 'deliver' | 'every-stage';

export interface Job {
  group: GroupId;
  /** What it does at this stage, for /pro/. */
  line: string;
}

export interface Agent {
  name: string;
  jobs: Job[];
}

export const agentGroups: { id: GroupId; title: string; purpose: string }[] = [
  { id: 'decide', title: 'Decide', purpose: 'Choose the strategy' },
  { id: 'plan', title: 'Plan', purpose: 'Work out how to do it, and win approval if you need it' },
  { id: 'deliver', title: 'Deliver', purpose: 'Carry it out' },
  { id: 'every-stage', title: 'Every stage', purpose: 'Check the work' },
];

export const proAgents: Agent[] = [
  { name: 'Strategy', jobs: [{ group: 'decide', line: 'Will do the research and compare the options.' }] },
  { name: 'Workbook', jobs: [{ group: 'decide', line: 'Will build the financial model behind the numbers.' }] },
  {
    name: 'Program delivery',
    jobs: [
      { group: 'plan', line: 'Will build the plan and the roadmap.' },
      { group: 'deliver', line: 'Will build the registers, dashboard and status report.' },
    ],
  },
  { name: 'Board paper', jobs: [{ group: 'plan', line: 'Will write the paper that asks for approval.' }] },
  { name: 'Presentation', jobs: [{ group: 'plan', line: 'Will build the deck for a team, steering committee or board.' }] },
  { name: 'QA', jobs: [{ group: 'every-stage', line: 'Will list what to fix before anything goes out.' }] },
];

/** The jobs at one stage, each with the name of the agent that does it. */
export const jobsAt = (group: GroupId) =>
  proAgents.flatMap((a) => a.jobs.filter((j) => j.group === group).map((j) => ({ name: a.name, ...j })));

/** Frame Pro on /product/: each stage's question, and the documents that answer it. */
export const proStages: { name: string; question: string; documents: { name: string; text: string }[] }[] = [
  {
    name: 'Decide',
    question: 'Which option should we choose?',
    documents: [
      { name: 'Strategy paper', text: 'One recommendation, with the options compared' },
      { name: 'Workbook', text: 'The figures, and what would change the answer' },
    ],
  },
  {
    name: 'Plan',
    question: 'What will it take, and who has to agree?',
    documents: [
      { name: 'Delivery plan', text: 'The work, the owners, the dates and the budget' },
      { name: 'Board paper', text: 'The ask, the options, the cost and the risks' },
      { name: 'Presentation', text: 'A short deck for the people who have to agree' },
    ],
  },
  {
    name: 'Deliver',
    question: 'Are we on track, and what needs a decision now?',
    documents: [
      { name: 'Status report', text: 'One page that starts with the decision needed today' },
      { name: 'Program workbook', text: 'The roadmap, the registers and a dashboard' },
    ],
  },
];
