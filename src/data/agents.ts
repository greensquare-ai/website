/**
 * The Frame agent suite, as the site shows it (17 December 2026). Karim asked for the
 * agents to be part of Frame Pro and shown at work, confirmed the roster and the first
 * wave, and renamed Council to Partner Review. This one file is where they change.
 *
 * `wave` says when an agent is planned: 0 is available now (Frame Free), 1 is
 * the first wave, 2 follows it.
 *
 * Every line describes what an agent is planned to do, not what it has been shown to do.
 * Only Frame Free exists today. Nothing here is tested, and the scenes the
 * workspace plays are illustrative: a fictional company, no figures, no outcomes.
 *
 * 19 December 2026: the first agent was called Clarify, after the method's first step.
 * Karim asked why; a buyer has never met that name, so the agent is shown as Frame Free,
 * the plan they can get today. The id stays 'clarify'.
 */
export type AgentStatus = 'available' | 'planned';
export type ArtefactKind = 'summary' | 'doc' | 'sheet' | 'slides' | 'review';

export interface Agent {
  id: string;
  name: string;
  group: GroupId;
  status: AgentStatus;
  wave: 0 | 1 | 2;
  line: string;
  /** One illustrative run in the workspace: what is asked, three steps, what comes back. */
  scene: {
    prompt: string;
    steps: [string, string, string];
    /** `flags` marks rows by index in the signal colour: an objection, a gap, a fix. */
    artefact: { kind: ArtefactKind; title: string; rows: string[]; flags?: number[] };
  };
}

export type GroupId = 'decide' | 'research' | 'build' | 'review';

export const agentGroups: { id: GroupId; title: string; line: string }[] = [
  { id: 'decide', title: 'Decide on the real question', line: 'Find the question worth asking, weigh the real options and recommend one course, with what it rests on.' },
  { id: 'research', title: 'Research what is known', line: 'Gather the evidence and mark every fact as given, derived, inferred or unknown.' },
  { id: 'build', title: 'Build the papers the decision needs', line: 'Board papers, memos, decks and models, each leading with the decision.' },
  { id: 'review', title: 'Review it before anyone else does', line: 'Have a partner test the story, a red team attack it, the figures tied out and the pages checked before it circulates.' },
];

/** The fictional case every scene works on, so the suite reads as one piece of work. */
export const agentCase = 'Northgate: switch warehouse systems this year?';

export const agents: Agent[] = [
  {
    id: 'clarify', name: 'Frame Free', group: 'decide', status: 'available', wave: 0,
    line: 'Finds the real question before anyone weighs the options. Available now.',
    scene: {
      prompt: 'We have to pick a new warehouse system by the end of the month.',
      steps: ['Asking what made it urgent now', 'Separating fact from assumption', 'Naming the one thing to check first'],
      artefact: { kind: 'summary', title: 'Summary: the question worth asking', rows: ['Given', 'Derived', 'Inferred', 'Unknown'] },
    },
  },
  {
    id: 'options', name: 'Options', group: 'decide', status: 'planned', wave: 1,
    line: 'Weighs the real options against what matters to the decision.',
    scene: {
      prompt: 'Weigh the three switch dates against what the committee cares about.',
      steps: ['Listing what matters, in order', 'Scoring each date against it', 'Showing where the scores are guesses'],
      artefact: { kind: 'sheet', title: 'Options: three switch dates', rows: ['February', 'June', 'Stay and extend'] },
    },
  },
  {
    id: 'brief', name: 'Decision Brief', group: 'decide', status: 'planned', wave: 1,
    line: 'Recommends one course and states what it rests on and what would change it.',
    scene: {
      prompt: 'Recommend a course for the committee.',
      steps: ['Leading with the recommendation', 'Stating what it rests on', 'Saying what would change it'],
      artefact: { kind: 'doc', title: 'Decision Brief', rows: ['Recommendation', 'How sure it is', 'What it rests on', 'What would change it'] },
    },
  },
  {
    id: 'research', name: 'Researcher', group: 'research', status: 'planned', wave: 2,
    line: 'Gathers the evidence and labels each fact given, derived, inferred or unknown.',
    scene: {
      prompt: 'What do we actually know about extending support on the old system?',
      steps: ['Reading the contract and the emails', 'Labelling each fact', 'Listing what nobody has asked'],
      artefact: { kind: 'summary', title: 'Evidence: extended support', rows: ['Given', 'Inferred', 'Unknown', 'Unknown'] },
    },
  },
  {
    id: 'board-paper', name: 'Board paper', group: 'build', status: 'planned', wave: 1,
    line: 'Writes a board or committee paper that leads with the decision sought.',
    scene: {
      prompt: 'Draft the committee paper from the Decision Brief.',
      steps: ['Stating the decision sought in one sentence', 'Writing recommendations the minutes can record', 'Setting out options, cost and risk'],
      artefact: { kind: 'doc', title: 'Committee paper', rows: ['1.0 Purpose', '2.0 Recommendations', '3.0 Background', '4.0 Issues and options', '5.0 Implications'] },
    },
  },
  {
    id: 'memo', name: 'Memo', group: 'build', status: 'planned', wave: 2,
    line: 'Drafts a numbered memo with the answer first.',
    scene: {
      prompt: 'Write a one-page memo to the CFO on the switch date.',
      steps: ['Putting the answer first', 'Numbering the support', 'Cutting it to one page'],
      artefact: { kind: 'doc', title: 'Memo to the CFO', rows: ['1.0 Answer', '1.1 Why now', '1.2 What it rests on', '2.0 Next step'] },
    },
  },
  {
    id: 'deck', name: 'Deck', group: 'build', status: 'planned', wave: 2,
    line: 'Builds a slide storyline with one message per slide.',
    scene: {
      prompt: 'Turn the paper into a short deck for the meeting.',
      steps: ['Writing one message per slide', 'Ordering the storyline', 'Drafting each exhibit'],
      artefact: { kind: 'slides', title: 'Committee deck', rows: ['The decision', 'Three options', 'What it rests on', 'The ask'] },
    },
  },
  {
    id: 'model', name: 'Model', group: 'build', status: 'planned', wave: 2,
    line: 'Structures a spreadsheet model with inputs, workings, outputs and a breakeven.',
    scene: {
      prompt: 'Build the model behind the switch date.',
      steps: ['Separating inputs, workings and outputs', 'Linking every output to an input', 'Adding the breakeven'],
      artefact: { kind: 'sheet', title: 'Switch model.xlsx', rows: ['Inputs', 'Workings', 'Outputs', 'Breakeven'] },
    },
  },
  {
    id: 'partner-review', name: 'Partner Review', group: 'review', status: 'planned', wave: 1,
    line: 'Reads the draft as a partner would: the story holds, the logic is MECE, the message is simple, every claim traces, and the next steps are actions.',
    scene: {
      prompt: 'Partner review the committee paper before it goes out.',
      steps: ['Checking the story holds, answer first', 'Testing the logic is MECE and traceable', 'Tightening the language and next steps'],
      artefact: { kind: 'review', title: 'Partner Review', rows: ['Story holds', 'MECE, answer first', 'One simple message', 'Traceable to source', 'Plain language', 'Next steps are actions'], flags: [3] },
    },
  },
  {
    id: 'red-team', name: 'Red team', group: 'review', status: 'planned', wave: 2,
    line: 'Reads the draft as its toughest reader and lists what would sink it.',
    scene: {
      prompt: 'What would sink this paper in the room?',
      steps: ['Reading it as the toughest director', 'Finding the weakest claim', 'Ranking what would sink it'],
      artefact: { kind: 'review', title: 'Red team: what would sink it', rows: ['Unproven fix date', 'No cost for delay', 'Owner not named'], flags: [0, 1, 2] },
    },
  },
  {
    id: 'numbers', name: 'Numbers check', group: 'review', status: 'planned', wave: 1,
    line: 'Re-derives every figure and ties it back to its source.',
    scene: {
      prompt: 'Tie every figure in the paper to its source.',
      steps: ['Finding every figure', 'Re-deriving each one', 'Flagging any that do not tie'],
      artefact: { kind: 'sheet', title: 'Numbers check', rows: ['Ties', 'Ties', 'Does not tie', 'Ties'] },
    },
  },
  {
    id: 'qa', name: 'Pre-send QA', group: 'review', status: 'planned', wave: 1,
    line: 'Checks a document is consistent, sourced and ready to circulate.',
    scene: {
      prompt: 'Is the pack ready to circulate?',
      steps: ['Checking every source line', 'Checking terms match across the pack', 'Listing what to fix first'],
      artefact: { kind: 'review', title: 'Pre-send QA', rows: ['Sources', 'Consistent terms', 'Page numbers', 'Fix first'], flags: [3] },
    },
  },
];
