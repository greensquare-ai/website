/**
 * What is actually on offer today, stated once so the homepage, the product page and
 * the Frame page cannot describe three different products.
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
 * Frame Pro list.
 *
 * 22 December 2026. Frame comes by email only, once the address is confirmed. It is called
 * Frame, with no beta label; `Frame Free` was its name until then.
 */
export const offer = {
  free: {
    name: 'Frame',
    status: 'Free, available now',
    cta: 'Get Frame',
    oneLine: 'A free six-page PDF for Microsoft Copilot, ChatGPT or Claude. Confirm your email and we’ll send it to you.',
    /** Shown beside every form, before submission. */
    emailExchange: 'We’ll email you a link to confirm, then the PDF. No newsletter. Unsubscribe any time.',
    /** Shown once the link has been sent, after a line that names the address. */
    sent: 'Open it to confirm and get Frame.',
    starter: 'Use Frame in this PDF. Ask me one question at a time.',
    starterTemplate: [
      'The decision I’m working on:',
      'Why it needs deciding now:',
      'What I know, including any limits:',
      'Who decides, and by when:',
      'What I don’t know:',
    ],
    /** How Frame works, in three phases: what each one achieves, then what happens in it. */
    phases: [
      {
        name: 'Setup',
        summary: 'Give your AI the instructions it needs to interview you.',
        themes: [
          { title: 'Download Frame', text: 'Enter your email, then open the link we send you.' },
          { title: 'Upload it to your preferred AI tool', text: 'Start a new chat in Microsoft Copilot, ChatGPT or Claude, on an account your company allows.' },
          { title: 'Ask your AI to begin', text: 'The instructions in Frame take over, and your AI starts a discovery interview.' },
        ],
      },
      {
        name: 'Discovery',
        summary: 'Your AI asks one question at a time and challenges vague answers, to find out what you’re really deciding.',
        themes: [
          { title: 'Define the decision', text: 'It starts with “What exactly are you deciding, and why now?”, then looks for the problem behind it.' },
          { title: 'Widen the options', text: 'It asks for an option you haven’t seriously considered, including doing nothing.' },
          { title: 'Test the assumptions', text: 'It finds the belief everything rests on, and the limits nobody has checked.' },
        ],
      },
      {
        name: 'Synthesis',
        summary: 'Your AI turns your answers into one page you can share with the people making the decision.',
        themes: [
          { title: 'Reframe the question', text: 'You get a better question, in a short paragraph to paste into a paper or an email.' },
          { title: 'Separate fact from assumption', text: 'Each important claim is labelled, so others can check your thinking.' },
          { title: 'Identify what to check first', text: 'It names the missing fact that would most change the answer.' },
        ],
      },
    ],
    /** The PDF's four labels, as page 4 prints them. */
    evidenceLabels: [
      { tag: 'given', label: 'Known', meaning: 'It has been checked.', sounds: '‘The contract says ...’' },
      { tag: 'derived', label: 'Worked out', meaning: 'Calculated from what is known.', sounds: '‘That works out to ...’' },
      { tag: 'inferred', label: 'Likely', meaning: 'You believe it, or it follows from what is known, but nobody has checked it.', sounds: '‘If sales hold up, then ...’' },
      { tag: 'unknown', label: 'Not known', meaning: 'It matters, and nobody knows it yet.', sounds: '‘We haven’t asked them ...’' },
    ],
    dataFlow: [
      { what: 'Your email address', where: 'Held by our email provider, Resend. Unsubscribing stops the emails; we delete your record on request.' },
      { what: 'Your decision', where: 'Goes to the AI provider you choose (Microsoft, OpenAI, Anthropic or another), under its terms, and to anyone your account lets see it, such as your company’s administrators. GreenSquare AI never sees it.' },
      { what: 'Retention and training', where: 'Set by your AI provider and your account. Check your data settings before a confidential decision.' },
      { what: 'What not to share', where: 'Anything you may not share with that provider, such as client names under NDA, personal information, or price-sensitive or privileged material, unless your account and the provider’s terms allow it.' },
    ],
  },
  pro: {
    name: 'Frame Pro',
    status: 'In development',
    /** 17 December 2026: the price comes off every page (owner). Frame Pro reads as
        coming soon, and scripts/check-copy.mjs now lets no page show a price. */
    availability: 'Coming soon',
    cta: 'Tell me when it’s ready',
    /** What Pro is for (17 December 2026): the agent suite in src/data/agents.ts, as one
        pack. Every agent but Frame is planned and none is tested, so the lines say what
        Frame Pro is being built to do. */
    oneLine: 'Frame Pro is the paid version we’re building. It will help you decide on a strategy, plan how to carry it out, then deliver it, with a suite of agents to help at each stage.',
    waitlist: {
      joining: 'We’ll email you when it’s ready. This isn’t an order, and no payment is taken.',
      /** Shown beside the form, before submission. */
      emailExchange: 'We’ll email you a link to confirm, then write when Frame Pro is ready. Unsubscribe any time.',
      /** Shown once the link has been sent, after a line that names the address. */
      sent: 'Open it to join the Frame Pro list. No payment is taken.',
    },
  },
} as const;

/**
 * Questions a reader asks before signing up, answered once. Each page shows its own few;
 * an answer that the page already gives elsewhere is not repeated there.
 */
export const faq = [
  { id: 'ask', on: ['product'], q: 'Can’t I just ask the AI to question me?', a: 'You can. Frame saves you working out what to ask. It gives the AI the questions to ask, in order, tells it to challenge vague answers and tells it not to recommend an option.' },
  { id: 'drift', on: ['product'], q: 'What if the AI ignores the PDF?', a: 'It can happen. If it does,', link: { href: '/start/#troubleshooting', label: 'paste one of these replies', after: ' to bring the chat back.' } },
  { id: 'cost', on: ['product'], q: 'What does it cost?', a: 'Frame is free, with no payment details. The price of Frame Pro isn’t decided yet.' },
  { id: 'tested', on: ['product'], q: 'Has it been tested?', a: 'Not in a study. We tested an earlier version. It made the AI ask first and mark its evidence, but it didn’t make the AI a better judge than the same AI given all the facts.', link: { href: '/research/', label: 'Read the evidence' } },
  { id: 'pro-first', on: ['pro'], q: 'What can I use today?', a: 'Frame. It covers the first part, the questions before anyone weighs the options, and it costs nothing.', link: { href: '/product/', label: 'See how Frame works' } },
  { id: 'pro-decide', on: ['pro'], q: 'Will it make the decision for me?', a: 'No. It is planned to recommend a course of action and to state the assumptions behind it. You test it, change it and decide.' },
  { id: 'pro-price', on: ['pro'], q: 'What will it cost?', a: 'Neither the price nor the sale date is decided. We’ll publish the price before Frame Pro goes on sale. Joining the list commits you to nothing.' },
  { id: 'private', on: ['pro'], q: 'Who sees my decision?', a: 'The AI provider you choose, under its terms, and anyone your account lets see it, such as your company’s administrators. Frame Pro will run inside your own AI account, as Frame does, and GreenSquare AI will never see the chat. Check the data settings on that account before a confidential decision.' },
  { id: 'pro-tested', on: ['pro'], q: 'Has Frame Pro been tested?', a: 'No. It is still being built, and none of its agents has been tested. We tested an earlier version of the method in our own study, and it did not make the AI a better judge than the same AI given all the facts.', link: { href: '/research/', label: 'Read the evidence' } },
] as const;

export type FaqPage = 'product' | 'pro';
