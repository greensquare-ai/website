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
 * early access list.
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
    emailExchange: 'We’ll email you a link to confirm, then the PDF and two worked cases. No newsletter. Unsubscribe any time.',
    /** Shown once the link has been sent, after a line that names the address. */
    sent: 'Open it to confirm and get Frame.',
    starter: 'Use Frame in this PDF. Ask me one question at a time.',
    starterTemplate: [
      'The decision I am considering is:',
      'It became relevant because:',
      'The facts and constraints I know are:',
      'The owner and due date, if known, are:',
      'What I do not know is:',
    ],
    session: 'The PDF is written to take about ten minutes for one decision. Frame stops once the question is clear: it doesn’t rank the options or recommend one.',
    /** The three steps from download to the first question. /start/ expands them. */
    setup: [
      { title: 'Get the PDF', text: 'Enter your email, then open the link we send you.' },
      { title: 'Attach it to a new chat', text: 'Use Microsoft Copilot, ChatGPT or Claude, on an account your company allows.' },
      { title: 'Describe one decision', text: 'Answer the six questions one at a time. The PDF is written to take about ten minutes.' },
    ],
    /** The PDF's four labels, as page 4 prints them. */
    evidenceLabels: [
      { tag: 'given', label: 'Given', meaning: 'You supplied it, or it has been checked.', sounds: '‘The contract says ...’' },
      { tag: 'derived', label: 'Derived', meaning: 'Calculated from given facts.', sounds: '‘That works out to ...’' },
      { tag: 'inferred', label: 'Inferred', meaning: 'Reasoned from what is known, but not checked.', sounds: '‘If sales hold up, then ...’' },
      { tag: 'unknown', label: 'Unknown', meaning: 'It matters, and nobody knows it yet.', sounds: '‘We haven’t asked them ...’' },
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
    cta: 'Request early access',
    /** What Pro is for (17 December 2026): the agent suite in src/data/agents.ts, as one
        pack. Every agent but Frame is planned and none is tested, so the lines say what
        Frame Pro is being built to do. */
    oneLine: 'Frame stops at the question. Frame Pro, the paid version, is being built to carry on from there: compare the options, build the numbers, write the board paper and the deck, plan the delivery and check it all before it goes out.',
    waitlist: {
      joining: 'Joining is not an order. No payment is taken and you can leave at any time.',
      /** Shown beside the form, before submission. */
      emailExchange: 'We’ll email you a link to confirm, then write when Frame Pro is ready. Unsubscribe any time.',
      /** Shown once the link has been sent, after a line that names the address. */
      sent: 'Open it to join the early access list. No payment is taken.',
    },
  },
} as const;

/**
 * Questions a reader asks before signing up, answered once. Each page shows its own few;
 * an answer that the page already gives elsewhere is not repeated there.
 */
export const faq = [
  { id: 'private', on: ['pro'], q: 'Who sees my decision?', a: 'The AI provider you choose, under its terms, and anyone your account lets see it, such as your company’s administrators. Frame runs inside your own AI account, and GreenSquare AI never sees the chat. Check the data settings on that account before a confidential decision.' },
  { id: 'tested', on: ['product'], q: 'Has it been tested?', a: 'Not in a study. An earlier version of the method was, and it didn’t make the AI a better judge than the same AI given all the facts.', link: { href: '/research/', label: 'Read the evidence' } },
  { id: 'questionnaire', on: ['product'], q: 'Is it just a questionnaire?', a: 'No. The PDF gives the AI rules to follow. It adapts each question to what you have already said, and challenges vague answers.' },
  { id: 'drift', on: ['product'], q: 'What if the AI ignores the PDF?', a: 'It can happen. The PDF instructs the AI; it can’t force it.', link: { href: '/start/#troubleshooting', label: 'Paste one of these replies', after: ' to bring the chat back.' } },
  { id: 'cost', on: ['product'], q: 'What does it cost?', a: 'Frame is free, with no payment details. The price of Frame Pro isn’t decided yet.' },
  { id: 'pro-tested', on: ['pro'], q: 'Has Frame Pro been tested?', a: 'No. It is still being built, and none of its agents has been tested yet. An earlier version of the method, which did write a Decision Brief, was tested in our own study, published on this site. It changed how the AI worked, but it did not make the AI a better judge than the same AI given all the facts.', link: { href: '/research/', label: 'Read the evidence' } },
  { id: 'pro-decide', on: ['pro'], q: 'Will it make the decision for me?', a: 'No. It is planned to recommend a course of action and to state the assumptions behind it. You test it, change it and decide.' },
  { id: 'pro-files', on: ['pro'], q: 'Will it make the Word, Excel and PowerPoint files?', a: 'Where your AI can create files, the agents are written to produce them. Where it cannot, you get the content ready to paste. Which one you get depends on your AI account and plan.' },
  { id: 'pro-price', on: ['pro'], q: 'What will it cost?', a: 'Neither the price nor the sale date is decided. We’ll publish the price before Frame Pro goes on sale. Requesting early access commits you to nothing.' },
  { id: 'pro-first', on: ['pro'], q: 'What can I use today?', a: 'Frame. It covers the first part, the questions before anyone weighs the options, and it costs nothing.', link: { href: '/product/', label: 'See how Frame works' } },
] as const;

export type FaqPage = 'product' | 'pro';
