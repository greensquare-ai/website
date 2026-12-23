/**
 * The six Frame Pro agents, as the site shows them. This one file is where the roster changes.
 *
 * 22 December 2026 (decision register rows 15, 16, 74 and 96): Frame sets up the decision; six
 * agents, one per job, carry it from strategy to sign-off to delivery. Excel and QA work at
 * every stage and sit under the stage they serve first.
 *
 * Every agent is planned and none is tested. The lines say what an agent is being built to do,
 * not what it has been shown to do.
 */
export type GroupId = 'strategy' | 'sign-off' | 'delivery';

export interface Agent {
  name: string;
  group: GroupId;
  /** What it does, for /pro/. */
  line: string;
  /** What it makes, for /product/. */
  makes: string;
}

export const agentGroups: { id: GroupId; title: string }[] = [
  { id: 'strategy', title: 'Strategy' },
  { id: 'sign-off', title: 'Sign-off' },
  { id: 'delivery', title: 'Delivery' },
];

export const proAgents: Agent[] = [
  { name: 'Strategy', group: 'strategy', line: 'Starts with the research, then does the analysis that answers the decision.', makes: 'An analysis of the options, starting with the research' },
  { name: 'Excel', group: 'strategy', line: 'Builds the workbook behind the analysis.', makes: 'The workbook behind the analysis' },
  { name: 'Board paper', group: 'sign-off', line: 'Writes the decision or board paper that goes up for sign-off.', makes: 'The paper that goes up for sign-off' },
  { name: 'Presentation', group: 'sign-off', line: 'Builds the deck for a team, steering committee or board.', makes: 'A deck for a team, steering committee or board' },
  { name: 'Program delivery', group: 'delivery', line: 'Builds the delivery plan, roadmap, registers, dashboard and status report.', makes: 'A delivery plan, roadmap, registers, dashboard and status report' },
  { name: 'QA', group: 'delivery', line: 'Checks all the work, at every stage, before it goes out.', makes: 'A list of what to fix, at every stage, before the work goes out' },
];
