/**
 * Frame and the six Frame Pro agents, as the site shows them. This one file is where the
 * roster changes.
 *
 * 22 December 2026 (decision register rows 15, 16, 74 and 96): the twelve agents shown since
 * 17 December come off. Frame sets up the decision; six agents, one per job, carry it from
 * strategy to sign-off to delivery. Excel and QA work at every stage and sit under the stage
 * they serve first.
 *
 * Only Frame is available. Every other line says what an agent is being built to do, not
 * what it has been shown to do. The scenes are illustrative: the fictional bank of the board
 * paper case, no figures and no outcomes.
 */
export type AgentStatus = 'available' | 'planned';
export type ArtefactKind = 'summary' | 'doc' | 'sheet' | 'slides' | 'review';
export type GroupId = 'decision' | 'strategy' | 'sign-off' | 'delivery';

export interface Agent {
  id: string;
  name: string;
  group: GroupId;
  status: AgentStatus;
  line: string;
  /** One illustrative run in the workspace: what is asked, three steps, what comes back. */
  scene: {
    prompt: string;
    steps: [string, string, string];
    /** `flags` marks rows by index in the signal colour: an objection, a gap, a fix. */
    artefact: { kind: ArtefactKind; title: string; rows: string[]; flags?: number[] };
  };
}

export const agentGroups: { id: GroupId; title: string; line: string }[] = [
  { id: 'decision', title: 'The decision', line: 'Six questions find the real decision and the one thing to check first, before any work starts.' },
  { id: 'strategy', title: 'Strategy', line: 'Research the options, then compare what each would cost, deliver and risk.' },
  { id: 'sign-off', title: 'Sign-off', line: 'Write the paper and build the deck a committee or board can decide on. Skip this stage if you need no formal approval.' },
  { id: 'delivery', title: 'Delivery', line: 'Turn the decision into a plan and its reporting, and check the work before it goes out.' },
];

/** The fictional case every scene works on, so the suite reads as one piece of work. */
export const agentCase = 'Home loan system: keep, fix or replace?';

export const agents: Agent[] = [
  {
    id: 'frame', name: 'Frame', group: 'decision', status: 'available',
    line: 'Asks six questions that find the real decision before anyone weighs the options.',
    scene: {
      prompt: 'The board has deferred our new home loan system twice. We need a yes this time.',
      steps: ['Asking what made it live now', 'Asking which option nobody has treated as real', 'Naming the one thing to check first'],
      artefact: { kind: 'summary', title: 'Summary: the decision, set up', rows: ['Given', 'Derived', 'Inferred', 'Unknown'] },
    },
  },
  {
    id: 'strategy', name: 'Strategy', group: 'strategy', status: 'planned',
    line: 'Starts with the research, then does the analysis that answers the decision.',
    scene: {
      prompt: 'Work through the three options: keep it, fix it or replace it.',
      steps: ['Researching what each option involves', 'Comparing cost, benefit and risk', 'Separating what is known from what is assumed'],
      artefact: { kind: 'doc', title: 'Options analysis', rows: ['Keep it', 'Fix it', 'Replace it', 'What it rests on'] },
    },
  },
  {
    id: 'excel', name: 'Excel', group: 'strategy', status: 'planned',
    line: 'Builds the workbook behind the analysis.',
    scene: {
      prompt: 'Build the workbook behind the comparison.',
      steps: ['Separating inputs, workings and outputs', 'Linking every output to an input', 'Checking the totals'],
      artefact: { kind: 'sheet', title: 'Options workbook.xlsx', rows: ['Keep it', 'Fix it', 'Replace it'] },
    },
  },
  {
    id: 'board-paper', name: 'Board paper', group: 'sign-off', status: 'planned',
    line: 'Writes the decision or board paper that goes up for sign-off.',
    scene: {
      prompt: 'Write the paper for the board.',
      steps: ['Stating the decision sought in one sentence', 'Setting out the options and the cost of waiting', 'Writing recommendations the minutes can record'],
      artefact: { kind: 'doc', title: 'Board paper', rows: ['1.0 Decision sought', '2.0 Recommendation', '3.0 Options', '4.0 Cost and risk'] },
    },
  },
  {
    id: 'presentation', name: 'Presentation', group: 'sign-off', status: 'planned',
    line: 'Builds the deck for a team, steering committee or board.',
    scene: {
      prompt: 'Turn the paper into a short deck for the meeting.',
      steps: ['Writing one message per slide', 'Ordering the storyline', 'Drafting each exhibit'],
      artefact: { kind: 'slides', title: 'Board deck', rows: ['The decision', 'Three options', 'Cost of waiting', 'The ask'] },
    },
  },
  {
    id: 'program-delivery', name: 'Program delivery', group: 'delivery', status: 'planned',
    line: 'Builds the delivery plan, roadmap, registers, dashboard and status report.',
    scene: {
      prompt: 'The board said yes. Set up the delivery.',
      steps: ['Turning the decision into a delivery plan', 'Building the roadmap and the registers', 'Setting up the status report'],
      artefact: { kind: 'doc', title: 'Delivery pack', rows: ['Delivery plan', 'Program roadmap', 'Initiative register', 'Benefits register', 'Executive dashboard'] },
    },
  },
  {
    id: 'qa', name: 'QA', group: 'delivery', status: 'planned',
    line: 'Checks all the work, at every stage, before it goes out.',
    scene: {
      prompt: 'Is the pack ready to go out?',
      steps: ['Tying every figure to the workbook', 'Checking every claim has a source', 'Listing what to fix first'],
      artefact: { kind: 'review', title: 'QA', rows: ['Figures tie', 'Claims have a source', 'Terms match', 'Fix first'], flags: [3] },
    },
  },
];

/** The six agents of Frame Pro: everything here but Frame itself. */
export const proAgents = agents.filter((a) => a.status === 'planned');
