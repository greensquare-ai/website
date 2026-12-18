/**
 * What is actually on offer today, stated once so the homepage, the product page and
 * the Frame Free page cannot describe three different products.
 *
 * Model names are permitted here and on the pages that read from this file. The
 * launch-era rule that kept model brands off the product surfaces was narrowed on
 * 10 September 2026 (docs/decisions.md) so that compatibility can be stated plainly.
 *
 * Corrected 19 September 2026. This file previously described Frame Free as a
 * plain-text method file that produces a Decision Brief. The artefact that is
 * actually delivered is a six-page PDF field guide that stops before evaluation.
 * The Decision Brief belongs to Frame Pro, which is in development.
 *
 * 15 December 2026. Frame Pro has an approved price and an open waitlist. Its contents
 * and ship date are not decided, so `pro` says so and describes neither.
 *
 * 17 December 2026. The price is no longer published: Frame Pro is coming soon, with an
 * early access list (the same Kit waitlist).
 */
export const offer = {
  free: {
    name: 'Frame Free',
    status: 'Beta, available now',
    oneLine: 'A free six-page PDF for ChatGPT, Claude, Gemini or Microsoft Copilot. Enter your email and download it straight away.',
    offerLine: 'Free six-page PDF, in beta. Download it straight away.',
    delivery: {
      object: 'A six-page PDF guide.',
      how: 'Attach it to a new chat and describe one decision. The AI asks six questions, one at a time.',
      after: 'The PDF downloads on the page as soon as you enter your email. There is no inbox wait.',
      setup: 'Under five minutes to set up.',
    },
    /** Shown beside every form, before submission. */
    emailExchange: 'Downloads straight away. Emails, including Frame Pro news, start only once you confirm. Unsubscribe any time.',
    /** Shown once the email provider accepts the request. Acceptance is not confirmation. */
    ready: {
      heading: 'Your PDF is ready.',
      body: 'Download it, then attach it to a new chat. To get Frame emails, confirm your address from the email we send.',
    },
    starter: 'Use Frame Free in this PDF. Ask me one question at a time.',
    starterTemplate: [
      'The decision I am considering is:',
      'It became relevant because:',
      'The facts and constraints I know are:',
      'The owner and due date, if known, are:',
      'What I do not know is:',
    ],
    inputs: [
      'The decision as you currently see it, in a paragraph.',
      'Who owns the decision and when it is due.',
      'The facts, figures and constraints you already hold. Where you do not know something, say so; the guide treats a stated unknown as evidence.',
    ],
    session: 'The PDF is written to take about ten minutes for one decision. Frame Free stops once the question is clear: it does not rank options or recommend what to do.',
    output: 'A seven-part summary: the decision as you brought it, the real question, the option nobody had considered, the assumption everything rests on, the limits nobody had checked, what is known and what is guessed, and the one thing to check first.',
    /** The canonical boundary. scripts/check-copy.mjs requires its second sentence on /free/. */
    boundary: 'Frame Free works on the question before anyone weighs the options. It does not compare options, recommend a course of action or produce a Decision Brief.',
    /** The three steps from download to the first question. /start/ expands them. */
    setup: [
      { title: 'Get the PDF', text: 'Enter your email. The PDF downloads on the page straight away.' },
      { title: 'Attach it to a new chat', text: 'Use ChatGPT, Claude, Gemini or Copilot, on an account your company allows.' },
      { title: 'Describe one decision', text: 'The AI asks six questions, one at a time, then writes a one-page summary.' },
    ],
    /** The guide's four evidence labels (page 4). The meanings are the site's plain reading. */
    evidenceLabels: [
      { tag: 'given', label: 'Given', meaning: 'You supplied it, or it has been checked.', sounds: '‘The contract says ...’' },
      { tag: 'derived', label: 'Derived', meaning: 'Calculated from given facts.', sounds: '‘That works out to ...’' },
      { tag: 'inferred', label: 'Inferred', meaning: 'Reasoned from what is known, but not checked.', sounds: '‘If churn holds, then ...’' },
      { tag: 'unknown', label: 'Unknown', meaning: 'It matters, and nobody knows it yet.', sounds: 'Competitor intent; an untested belief.' },
    ],
    compatibility: {
      tested: 'Frame Free itself has not been tested in a study. An earlier version of the method was, and the research pages report the result in full.',
      boundary: 'ChatGPT, Claude, Gemini and Microsoft Copilot. The PDF is written for the first three and names them; we have also used it in Copilot. Whether you can attach a PDF depends on your account and plan.',
    },
    dataFlow: [
      { what: 'Your email address', where: 'Held by our email provider, Kit. Unsubscribing stops the emails; we delete your record on request.' },
      { what: 'Your decision', where: 'Goes to the AI provider you choose (OpenAI, Anthropic, Google, Microsoft or another), under its terms, and to anyone your account lets see it, such as your company’s administrators. GreenSquare AI never sees it.' },
      { what: 'Retention and training', where: 'Set by your AI provider and your account. Check your data settings before a confidential decision.' },
      { what: 'What not to share', where: 'Anything you may not share with that provider, such as client names under NDA, personal information, or price-sensitive or privileged material, unless your account and the provider’s terms allow it.' },
    ],
    rights: 'A personal licence to use the guide for your own decisions. What you produce with it is yours to use and share. The guide itself is not for republishing or resale.',
  },
  pro: {
    name: 'Frame Pro',
    status: 'In development',
    /** 17 December 2026: the price comes off every page (Karim). Frame Pro reads as
        coming soon, and scripts/check-copy.mjs now lets no page show a price. */
    availability: 'Coming soon',
    cta: 'Request early access',
    /** What Pro is for (17 December 2026): the agent suite in src/data/agents.ts, as one
        pack. Every agent but Clarify is planned and none is tested, so the lines say what
        Frame Pro is being built to do. */
    oneLine: 'Frame Free stops at the question. Frame Pro, the paid version, is being built to carry on from there: weigh the options, recommend one, write the board paper, then review the story, check the numbers and QA it before it goes out.',
    format: 'One pack of agents you attach to your own AI account, like Frame Free',
    undecided: 'The price, and when it goes on sale.',
    /** Kit form 10334546, 'Frame Pro waitlist', separate from the Frame Free list. */
    waitlist: {
      joining: 'Joining is not an order. No payment is taken and you can leave at any time.',
      /** Shown beside the form, before submission. */
      emailExchange: 'We will email you about Frame Pro, including when it goes on sale. Emails start only once you confirm. Unsubscribe any time.',
      /** Shown once the email provider accepts the request. Acceptance is not confirmation. */
      ready: {
        heading: 'One step left: confirm your address.',
        body: 'Confirm from the email we send, and you are on the Frame Pro waitlist. No payment is taken.',
      },
    },
  },
} as const;

/**
 * Questions a reader asks before signing up, answered once. Each page shows its own few;
 * an answer that the page already gives elsewhere is not repeated there.
 */
export const faq = [
  { id: 'private', on: ['home', 'pro'], q: 'Who sees my decision?', a: 'The AI provider you choose, under its terms, and anyone your account lets see it, such as your company’s administrators. Frame runs inside your own AI account, and GreenSquare AI never sees the chat. Check the data settings on that account before a confidential decision.' },
  { id: 'prompt', on: ['home'], q: 'Can I just ask the AI to question me?', a: 'Yes. The PDF saves you working out what to ask. It sets the six questions and their order, has the AI mark what is known and what is guessed, and tells it to stop before recommending anything.' },
  /* Copy pack 3.1 and 3.2 (18 December 2026). Home carries the same answer, since the
     research page it linked to is gone. */
  { id: 'tested-short', on: ['home'], q: 'Has it been tested?', a: 'Not in a formal study. Eight worked examples, each run once through the current Frame Free guide by AI agents and reviewed against a frozen record, are published in full, including where the AI fell short.', link: { href: '/examples/', label: 'See the eight worked examples' } },
  { id: 'tested', on: ['free'], q: 'Has it been tested?', a: 'Not in a formal study. Eight worked examples, each run once through the current Frame Free guide by AI agents and reviewed against a frozen record, are published in full, including where the AI fell short.', link: { href: '/examples/', label: 'See the eight worked examples' } },
  { id: 'preview', on: ['home'], q: 'Can I see it before I give my email?', a: 'Yes. The six questions and a full sample summary are on this site, and so are eight complete examples.', link: { href: '/free/', label: 'See how it works' } },
  { id: 'questionnaire', on: ['free'], q: 'Is it just a questionnaire?', a: 'No. The PDF gives the AI rules to follow. It asks the six questions in order, one at a time, and adapts each one to what you have already said.' },
  { id: 'drift', on: ['free'], q: 'What if the AI ignores the guide?', a: 'It can happen. The PDF instructs the AI; it cannot force it. The start guide has replies you can paste to bring the chat back.', link: { href: '/start/#troubleshooting', label: 'See the replies' } },
  { id: 'cost', on: ['free'], q: 'What does it cost?', a: 'Frame Free costs nothing and asks for no payment details. Frame Pro, the paid version, is not on sale yet and has a waitlist.', link: { href: '/pro/', label: 'Read about Frame Pro' } },
  /* Copy pack 4.4 (18 December 2026): the earlier study no longer sits beside Pro. */
  { id: 'pro-tested', on: ['pro'], q: 'Has Frame Pro been tested?', a: 'No. It is still being built. When it is ready, it will be published with worked examples run and reviewed the same way as Frame Free’s.' },
  { id: 'pro-decide', on: ['pro'], q: 'Will it make the decision for me?', a: 'No. It is planned to recommend a course of action and to state the assumptions behind it. You test it, change it and decide.' },
  { id: 'pro-files', on: ['pro'], q: 'Will it make the Word, Excel and PowerPoint files?', a: 'Where your AI can create files, the agents are written to produce them. Where it cannot, you get the content ready to paste. Which one you get depends on your AI account and plan.' },
  { id: 'pro-price', on: ['pro'], q: 'What will it cost?', a: 'The price is not decided. It will be published before Frame Pro goes on sale. Requesting early access commits you to nothing.' },
  { id: 'pro-first', on: ['pro'], q: 'What can I use today?', a: 'Frame Free. It covers the first part, the questions before anyone weighs the options, and it costs nothing.', link: { href: '/free/', label: 'See how Frame Free works' } },
] as const;

export type FaqPage = 'home' | 'free' | 'pro';

/**
 * The five decision situations of the 9 October 2026 examples. Retired from the pages on
 * 18 December 2026 with those examples (src/data/program-examples.ts replaces both), and
 * kept because the retired records in src/data/examples.ts refer to them.
 */
export const situations = [
  { id: 'vendor-renewal', title: 'Vendor renewal', issue: 'Is the software really the problem, and is the deadline real?' },
  { id: 'capacity-hiring', title: 'Capacity and hiring', issue: 'Is the bottleneck people, the workflow or the scope?' },
  { id: 'capital-purchase', title: 'Capital purchase', issue: 'Which demand or usage assumption is the case resting on?' },
  { id: 'project-continuation', title: 'Project continuation', issue: 'Has the goal changed, or is money already spent driving the choice?' },
  { id: 'pricing-change', title: 'Pricing or service change', issue: 'How will customers respond, and which cost assumptions need checking?' },
] as const;

/** The six questions Frame Free puts to the decision, in order, as the guide holds them. */
export const freeQuestions = [
  ['The decision and trigger', 'What exactly are you deciding, and what made it live now?'],
  ['The decision underneath', 'If the immediate choice disappeared, what larger question would remain?'],
  ['The missing option', 'Which genuine third path have you not treated as real, including doing nothing?'],
  ['The load-bearing assumption', 'Which single belief would change the decision if it proved wrong?'],
  ['Untested constraints', 'Which deadlines, budgets or stakeholder positions are verified, and which are assumed?'],
  ['The evidence map', 'What is given, derived, inferred or unknown? Keep approximations visible.'],
] as const;
