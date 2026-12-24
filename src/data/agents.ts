/**
 * The six Frame Pro agents, as the site shows them. This one file is where the roster changes.
 *
 * 22 December 2026 (decision register rows 15, 16, 74 and 96): Frame sets up the decision; six
 * agents, one per job, carry it through to delivery. 24 December 2026: grouped by what the
 * reader needs done, so no group shares a name with an agent and QA has a group of its own.
 *
 * Every agent is planned and none is tested. The lines say what an agent is being built to do,
 * not what it has been shown to do.
 */
export type GroupId = 'analysis' | 'endorsement' | 'delivery' | 'every-stage';

export interface Agent {
  name: string;
  group: GroupId;
  /** What it does, for /pro/. */
  line: string;
  /** What it makes, for /product/. */
  makes: string;
}

export const agentGroups: { id: GroupId; title: string; purpose: string }[] = [
  { id: 'analysis', title: 'Analysis', purpose: 'Work out the answer' },
  { id: 'endorsement', title: 'Endorsement', purpose: 'Get the decision made' },
  { id: 'delivery', title: 'Delivery', purpose: 'Carry it out' },
  { id: 'every-stage', title: 'Every stage', purpose: 'Check the work' },
];

export const proAgents: Agent[] = [
  { name: 'Strategy', group: 'analysis', line: 'Will do the research and compare the options.', makes: 'An analysis of the options, starting with the research' },
  { name: 'Excel', group: 'analysis', line: 'Will build the workbook behind the numbers.', makes: 'The workbook behind the numbers' },
  { name: 'Board paper', group: 'endorsement', line: 'Will write the paper that asks for the decision.', makes: 'The paper that goes up for endorsement' },
  { name: 'Presentation', group: 'endorsement', line: 'Will build the deck for a team, steering committee or board.', makes: 'A deck for a team, steering committee or board' },
  { name: 'Program delivery', group: 'delivery', line: 'Will build the plan, roadmap, registers, dashboard and status report.', makes: 'A delivery plan, roadmap, registers, dashboard and status report' },
  { name: 'QA', group: 'every-stage', line: 'Will list what to fix before anything goes out.', makes: 'A list of what to fix before anything goes out' },
];
