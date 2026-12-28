/**
 * The three worked cases: one board paper, one strategy, one program delivery.
 *
 * The words are the text the owner reviewed on 24 December 2026 and are the source of truth for every
 * page that shows a case. They run in the order a reader needs them: the decision, then the
 * options, then the assumption the choice rests on. All three are
 * illustrative: the organisations, people and figures are fictional, none is a customer
 * result, and Frame did not write the management responses.
 *
 * `frameAsks` and `quote` are word for word from the Frame PDF (pages 3 and 4) and change with it.
 *
 * Figures here are fictional money, not a Frame price. Pages wrap them in `data-fictional`
 * so scripts/check-copy.mjs can tell the two apart.
 */
export type CaseId = 'strategy' | 'board-paper' | 'program-delivery';

/** Plain text, or a label followed by what it means. */
export type CaseText = string | { lead: string; text: string };

/** One option in a cost exhibit. Money is in units of $100,000, so every figure is a whole number. */
export interface CostOption {
  name: string;
  resolves: string;
  upfront: number;
  annual: number;
  /** Shown as "rising" beside the annual cost. */
  rising?: boolean;
  /** Years the old system keeps running, at its own cost, while this option is built. */
  buildYears?: number;
  /** How long a borrower waits for a loan decision under this option. */
  decisionTime: string;
  remaining: string;
}

/** Keep, fix and replace, in that order. `tenYears` works out what each one adds up to. */
export interface CostExhibit {
  title: string;
  options: [CostOption, CostOption, CostOption];
  note: string;
}

/** Ten years of an option, undiscounted: the running cost, with the old system kept on while a new one is built, and the total. */
export function tenYears(o: CostOption, keep: CostOption) {
  const running = o.annual * 10 + (o.buildYears ?? 0) * (keep.annual - o.annual);
  return { running, total: o.upfront + running };
}

export type Month = 'June' | 'July' | 'August' | 'September' | 'October';

/** What had to be ready, and the month it falls in under each start date. DatesExhibit.astro draws the move. */
export interface DatesExhibit {
  title: string;
  /** The start first proposed, and the one agreed. */
  first: string;
  agreed: string;
  /** Months of busy season, counted from June. */
  busy: number;
  rows: { name: string; problem: string; fix: string; before: Month; after: Month }[];
}

/** A pack before and after its first page was rebuilt. PackExhibit.astro draws the old pack, then the new page. */
export interface PackExhibit {
  title: string;
  pages: number;
  riskPage: number;
  /** What the reader should see in the old pack. */
  before: string;
  /** Day one, and how many more days the seller's system runs in the homes at risk. */
  dayOne: string;
  extraDays: number;
  /** `status` is where the requirement stands. One is at risk; the rest are on track, and `stop` is what could change that. */
  rows: { name: string; need: string; status: string; atRisk?: boolean; stop?: string }[];
  /** What the new page asks for, and the two ways to do it. */
  decision: string;
  choices: { cost: string; text: string }[];
  note: string;
}

export type CaseBlock =
  | { kind: 'text'; text: string }
  | { kind: 'quote'; question: 1 | 2 | 3 | 4 | 5 | 6; text: string }
  | { kind: 'list'; items: CaseText[] }
  | { kind: 'costs'; exhibit: CostExhibit }
  | { kind: 'dates'; exhibit: DatesExhibit }
  | { kind: 'pack'; exhibit: PackExhibit };

export interface WorkedCase {
  id: CaseId;
  /** The stage of the work, and the agent group it belongs to. */
  type: string;
  sector: string;
  /** What the case is about, in a few words, for the list on Home. */
  context: string;
  pattern: string;
  headline: string;
  fiction: string;
  /** The story in about 50 words, for the panel on /case-studies/. */
  brief: string;
  /** The answer first: what happened, why and what was decided. It opens the case's own page. */
  opening: string[];
  questions: { original: string; frameAsks: string; better: string; checkFirst: string };
  /** What the better question led to, in a few words, for the list on Home. */
  outcome: string;
  sections: { heading: string; blocks: CaseBlock[] }[];
  takeaway: string;
  description: string;
}

const t = (text: string): CaseBlock => ({ kind: 'text', text });

/** Keeps a date, an amount, "re-entered" or "86-page" on one line. The description is for search results, so it stays plain. */
const tie = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value), (key, text) =>
    typeof text !== 'string' || key === 'description' ? text : text
      .replace(/(\$[\d.,]+) (million)/g, '$1\u00a0$2')
      .replace(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December)\b/g, '$1\u00a0$2')
      .replace(/\b(re|\d+)-(enter|page)/g, '$1-\u2060$2'));

export const cases: WorkedCase[] = tie<WorkedCase[]>([
  {
    id: 'strategy',
    type: 'Strategy',
    sector: 'Government',
    context: 'a payroll start date that suited head office and not the front line',
    pattern: 'An untested assumption',
    headline: 'An agency moved the start of its new payroll system from July to October, because July was the front line’s busiest month',
    fiction: 'Illustrative. The agency, its people and its figures are fictional.',
    brief: 'A federal agency planned to start its new payroll system on 1 July. The service delivery division, the front line, hadn’t signed off, so corporate services wrote a paper on what a delay would cost. The problem was the date: July was service delivery’s busiest month. Once someone asked what stood in the way, both divisions accepted 1 October.',
    opening: [
      'A federal agency was replacing its finance and payroll system, and all 3,300 staff had to move on the same day. The corporate services division, which ran finance and payroll for the agency, led the project and planned for 1 July, the first day of the financial year. By March, the service delivery division, the front line with most of the staff, still hadn’t signed off. The start couldn’t go ahead without it, so the project faced a delay that would cost $200,000 a month.',
      'Corporate services wrote a paper on that cost, when the problem was the date: July was service delivery’s busiest month, and a rushed start could mean people were paid incorrectly. Once the project director asked what stood in the way, both divisions accepted a start on 1 October, at a cost of about $600,000.',
    ],
    questions: {
      original: 'Service delivery still hasn’t signed off the 1 July start for our new payroll system. Help me write a paper on what each month of delay will cost us.',
      frameAsks: 'Which deadlines, budgets or stakeholder positions are verified, and which are assumed?',
      better: 'What would a 1 July start require of service delivery, and is there a date that works for both divisions?',
      checkFirst: 'What service delivery has on in June and July',
    },
    outcome: 'A start on 1 October that both divisions could meet',
    sections: [
      {
        heading: 'The 1 July start was at risk because it suited corporate services and not service delivery',
        blocks: [
          t('The agency had 3,300 staff, and 2,400 of them worked in service delivery. All staff would move on the same day, because moving one division at a time would mean paying people from two systems. New pays would still be tested against the old system first. One date had to work for both divisions, and the agency head wouldn’t approve it until both had signed off. By March, service delivery had said three times that it would come back with an answer.'),
          t('The two divisions had different things to weigh. For corporate services, 1 July was the first day of the financial year, so pay, tax and finance records would start clean. Each month after it would cost $200,000 in support fees, contractors kept on and a project team waiting. For service delivery, the busy season started in June and July was the busiest month, so a July start would fall on staff who had the least time for it.'),
          t('Corporate services looked only at its own side. It put the missing answer down to reluctance. A service delivery manager had raised July in a planning meeting, but nobody followed it up.'),
          t('The chief operating officer, who led corporate services and was accountable for the project, asked for a paper on the cost of delay. The paper took three weeks, and finance checked the figure twice. The head of service delivery accepted the number and still didn’t sign off the date, because the paper said nothing about what a July start would mean for service delivery.'),
          { kind: 'quote', question: 5, text: 'Ask who set it and when it was last checked. ‘The deadline is fixed’ often means nobody has asked.' },
          t('Finance had set 1 July. The project budget was verified, and so was the supplier’s timetable. The date was verified for corporate services and assumed for service delivery.'),
        ],
      },
      {
        heading: 'Service delivery couldn’t be ready for 1 July on adoption, budget or cutover',
        blocks: [
          t('The chief operating officer asked the project director to find out what was in the way. The director spent a morning with the service delivery managers and came back with one page (see the exhibit).'),
          {
            kind: 'dates',
            exhibit: {
              title: 'A 1 October start moves training, overtime and the first new pay out of the busy season',
              first: '1 July',
              agreed: '1 October',
              busy: 3,
              rows: [
                { name: 'Change management and adoption', problem: '140 team leaders, who approve shifts and leave, needed two days’ training. The system wouldn’t be ready to train on until June, as the busy season started', fix: 'Train them in September, once demand drops', before: 'June', after: 'September' },
                { name: 'Budget', problem: 'Overtime to cover their shifts fell in June, when that year’s budget was already committed', fix: 'Pay for it from the new year’s budget', before: 'June', after: 'September' },
                { name: 'Cutover readiness', problem: '300 seasonal staff start in July, the hardest pay run of the year', fix: 'Run the first new pay in October, after they finish, with two of the supplier’s specialists on site', before: 'July', after: 'October' },
              ],
            },
          },
          t('All three problems came from the timing. Even if the agency had paid for the overtime, training would still have fallen in the busy season and the first new pay in July.'),
        ],
      },
      {
        heading: 'Both divisions accepted that the start had to move to 1 October, at a cost of about $600,000',
        blocks: [
          t('Corporate services proposed 1 October, the start of the next quarter, on those terms. The head of service delivery signed off two weeks later.'),
          t('With the date agreed, everyone could see what the delay would cost and what it was for. The agency head accepted about $600,000 for the three extra months. The alternative was to start a new payroll system in the busiest month, with 300 seasonal staff joining and team leaders not yet trained. That would have put people at risk of being paid incorrectly.'),
        ],
      },
    ],
    takeaway: 'Before you propose a cutover date to another division, ask what that date would mean for its change management, budget and readiness. Be clear on the proposed date, the cost to both divisions and the cutover plan. Then give the other division everything it needs to make the decision.',
    description: 'A fictional federal agency costs a delay to its new payroll system before asking whether the start date works for the front line. An illustrative strategy case.',
  },
  {
    id: 'board-paper',
    type: 'Board paper',
    sector: 'Banking',
    context: 'whether to replace a 17-year-old home loan system',
    pattern: 'A missing alternative',
    headline: 'A bank’s board approved a new home loan system, although the old one still worked, because keeping it would cost more over time',
    fiction: 'Illustrative. The bank, its people and its figures are fictional.',
    brief: 'A mid-size bank’s home loan system was 17 years old, and the board had deferred a replacement twice. The old system still worked, and management had never shown what waiting would cost. Once every option was on one page, the board approved the $23 million replacement.',
    opening: [
      'A mid-size bank’s home loan system was 17 years old. Staff retyped loan details by hand, upkeep rose every year and the risk of a cyber attack was growing. Borrowers waited nine days for a decision, against three at the closest rival. The board had still deferred a replacement twice. The old system worked, half the directors wanted to spend the money elsewhere, and management had never shown what waiting would cost.',
      'The board then asked for every option on one page, and management compared keeping, fixing and replacing the system. A new system would remove most of the manual work and cut the yearly running cost from $9.1 million to $3.3 million. Fixing the old one would only put off the replacement. The board approved the $23 million replacement, because each further year of delay would push back savings of about $5.8 million a year, keep borrowers waiting and leave the bank exposed to a cyber attack.',
    ],
    questions: {
      original: 'We need board approval for a $23 million IT system upgrade. So I can start drafting the board paper, what are some pros and cons?',
      frameAsks: 'What other option have you not seriously considered, including doing nothing?',
      better: 'Should we keep, fix or replace our home loan system, and what would another year of waiting cost us?',
      checkFirst: 'Which costs the bank would avoid by starting this year',
    },
    outcome: 'A $23 million replacement that will save about $5.8 million a year',
    sections: [
      {
        heading: 'Half the board saw an ageing system slowing loans and raising cyber risk, and half wanted to spend the money elsewhere',
        blocks: [
          t('The old system still worked, but 30 staff retyped loan details from it into another system, which held up every application. Three side systems existed only to fill its gaps.'),
          t('The directors were split on which risk mattered more. Half were concerned about the age of the system. Upkeep would keep rising, the risk of a cyber attack would keep growing, and borrowers could go to faster rivals. The other half were more concerned about the $23 million and two years of disruption. They wanted to put the money into other parts of the business while the old system still worked.'),
          t('Management’s third paper ran to 48 pages on faster decisions, better data and less manual work. Nobody disputed those benefits, but the paper didn’t say why the bank should pay for them this year.'),
          { kind: 'quote', question: 3, text: 'It has to be an option you could really choose. ‘Do nothing for six months’ and ‘A, but half the size’ both count.' },
          t('That test would have turned up two options the paper didn’t cover. The bank could keep the old system, as the board had chosen each time it deferred, or it could spend less and fix the worst of it.'),
        ],
      },
      {
        heading: 'Keeping or fixing the old system would cost less upfront and more to run than a new one',
        blocks: [
          t('Management had shortlisted two suppliers and, after two deferrals, the board asked to hear from both. The first opened with the benefits and promised a simple migration. A director interrupted: “What does it cost us to say no again?”'),
          t('The second supplier had a page on that, comparing the yearly cost of the old system with the cost of a new one. The figures came from a company that wanted the contract, so the chair asked management to have them checked independently and come back in a month with every option on one page (see the exhibit).'),
          {
            kind: 'costs',
            exhibit: {
              title: 'Replacing the system would cost the most upfront and the least over ten years',
              options: [
                { name: 'Keep it', resolves: 'None', upfront: 0, annual: 91, rising: true, decisionTime: 'Nine days', remaining: 'All of them, and the same decision next year' },
                { name: 'Fix it', resolves: 'Half the manual data entry and the worst security gaps', upfront: 70, annual: 70, rising: true, decisionTime: 'About seven days', remaining: 'Half the data entry, rising upkeep and a 17-year-old system at the centre' },
                { name: 'Replace it', resolves: 'Most of the data entry, the side systems, the rising upkeep and the security gaps', upfront: 230, annual: 33, buildYears: 2, decisionTime: 'About three days', remaining: 'Some data entry, two years of change before any saving starts, and the risk of running late or over budget' },
              ],
              note: 'Running cost covers upkeep, manual data entry and the side systems. The ten-year total for replacing includes two more years of the old system’s costs while the new one is built. The totals hold running costs at today’s level, so they leave out rising upkeep. Part of the saving is staff time released, so the cash saving depends on how many of those roles the bank leaves vacant or avoids hiring for elsewhere.',
            },
          },
          t('Over ten years, before discounting, replacing was the cheapest option. Discounted at 8% a year, fixing and replacing cost about the same, and rising upkeep would favour replacing. Fixing would have paid for itself sooner, but the bank would still have had to replace the system eventually, which would take the upfront cost to $30.0 million.'),
        ],
      },
      {
        heading: 'The board approved the replacement, because delay meant higher running costs, slower loans and a growing cyber risk',
        blocks: [
          t('The directors who wanted to spend the money elsewhere had treated waiting as free. The page showed that another delay would cost the bank in three ways.'),
          {
            kind: 'list',
            items: [
              { lead: 'Running cost', text: 'the old system cost $9.1 million a year to run, against $3.3 million for a new one. Each year of delay would push back savings of about $5.8 million a year, and more as upkeep rose.' },
              { lead: 'Customers', text: 'borrowers would keep waiting three times as long as they would at the bank’s closest rival.' },
              { lead: 'Cyber risk', text: 'the bank was relying on temporary controls to cover security gaps, and its regulator expected those gaps to be fixed.' },
            ],
          },
          t('Only the running cost could be given a dollar figure, so the $5.8 million left out the other two.'),
          t('The board approved the $23.0 million, knowing that it couldn’t go to other parts of the business and that no saving would arrive during the two-year build. Management could have brought that page to the first meeting.'),
        ],
      },
    ],
    takeaway: 'Before you ask a board to fund an investment, set out every option it could really choose, including doing nothing. For each one, show the upfront investment, the annual cost and the problems that would remain. Then the board can compare the cost of acting with the cost of waiting, and make the decision.',
    description: 'A fictional bank’s board defers replacing its home loan system twice, because the paper never shows what waiting would cost. An illustrative board paper case.',
  },
  {
    id: 'program-delivery',
    type: 'Program delivery',
    sector: 'Aged care',
    context: 'getting six homes ready for day one of an acquisition',
    pattern: 'A buried decision',
    headline: 'An aged care group was ready for day one after an acquisition, once its steering committee was asked how to meet the one resident safety requirement at risk',
    fiction: 'Illustrative. The group, its people and its figures are fictional.',
    brief: 'An aged care group was acquiring six homes, and 1 July was day one. At two of them, medication records wouldn’t be in its system in time. The steering committee’s 86-page pack left this on page 52 and asked for no decision. Once it was on page one, the committee chose to keep the seller’s system running for 30 more days.',
    opening: [
      'An aged care group was acquiring six homes from another operator, and 1 July was day one, when it would start running them. It had to be ready in five areas: clinical records, regulatory approval, workforce and payroll, supply contracts, and residents and families. Clinical records were at risk. Aged care standards require a current, accurate record of every resident’s medicines, because a mistake could mean a resident is given the wrong medicine. At two homes, those records wouldn’t be in the group’s system in time.',
      'The steering committee wanted to know what could stop the handover, but its 86-page pack left this on page 52 and asked for no decision. Once it was on page one, the committee had a clear choice: pay extra nurses to rush the records, or pay the seller to keep its system running for longer. It chose the seller’s system for 30 days, because it didn’t want medication records re-entered under time pressure. That cost $85,000, against $140,000 for the nurses.',
    ],
    questions: {
      original: 'Our steering committee meets next week on the six homes we’re acquiring. Summarise how each workstream is tracking for the pack.',
      frameAsks: 'What exactly are you deciding, and why now?',
      better: 'What must we decide today so that all six homes can run safely on 1 July?',
      checkFirst: 'Whether the records have to move by 1 July, or staff only need to reach them from that date',
    },
    outcome: 'All six homes ready to run safely from day one',
    sections: [
      {
        heading: 'The committee needed to know whether the group was ready for day one, and the pack reported progress by workstream',
        blocks: [
          t('The group ran 31 homes, and the six new ones would bring 540 residents and 620 staff. From day one, it would be responsible for the residents, the staff and the homes’ compliance.'),
          t('A steering committee of five executives met every month to approve spending and settle whatever the program team couldn’t. Its pack gave every workstream its own pages.'),
          t('The executives wanted to know whether the homes would be ready and what could stop them. The answer was spread across a dozen pages, so they asked. The chief operating officer asked in the meeting, phoned the people lead and then emailed the program director, and got three slightly different answers. The committee then asked for two more weekly reports, and by May the team was spending two days a week on reporting.'),
          t('The biggest risk to day one was on page 52. At two of the six homes, medication records had to be re-entered by hand, and the work wouldn’t be finished by 1 July.'),
          { kind: 'quote', question: 1, text: 'State the decision in one sentence, then say why it has to be made now.' },
          t('The pack couldn’t do that. It marked the risk amber and never asked the committee to decide anything.'),
        ],
      },
      {
        heading: 'Four of the five day-one requirements were on track, and clinical records needed a decision',
        blocks: [
          t('The program director rebuilt page one around what had to happen by 1 July (see the exhibit). The plan, the team and the facts didn’t change.'),
          {
            kind: 'pack',
            exhibit: {
              title: 'The new page one put the risk first and asked for a decision',
              pages: 86,
              riskPage: 52,
              before: 'The risk was on page 52, marked amber. The pack asked for no decision.',
              dayOne: '1 July',
              extraDays: 30,
              rows: [
                { name: 'Clinical records', need: 'Aged care standards require a current, accurate record of every resident’s medicines', status: 'At two of the six homes, medication records must be re-entered by hand, and the work won’t be finished by 1 July', atRisk: true },
                { name: 'Regulatory approval', need: 'The regulator adds the six homes to the group’s registration', status: 'Competition clearance received, aged care application lodged in April', stop: 'A late request for more information' },
                { name: 'Workforce and payroll', need: '620 staff are employed and paid by the group, with a registered nurse on duty in every home at all times', status: '588 have accepted', stop: '32 offers still open, first pay run not yet tested' },
                { name: 'Supply contracts', need: 'Food, linen and pharmacy supply starts', status: 'Five homes signed, the sixth due by 31 May', stop: 'The sixth pharmacy contract slips into June' },
                { name: 'Residents and families', need: 'All 540 residents and their families know what is changing', status: 'Meetings held at four homes, the last two due by 7 June', stop: 'Questions about fees that the group can’t yet answer' },
              ],
              decision: 'Keep the seller’s system 30\u00a0more\u00a0days, or rush the records',
              choices: [
                { cost: '$85,000', text: 'The seller keeps its system running in the two homes for 30 more days' },
                { cost: '$140,000', text: 'Extra nurses re-enter and double-check the records in time' },
              ],
              note: 'Status is at mid-May.',
            },
          },
        ],
      },
      {
        heading: 'The committee extended the seller’s system for 30 days at a cost of $85,000, instead of rushing the clinical records',
        blocks: [
          t('The old pack had treated moving every record by 1 July as the requirement. What the homes needed was for staff to reach accurate records on the day, and there were two practical ways to do that. Paper charts weren’t one of them, because staff would still have had to copy the same records by hand.'),
          t('The group could spend $140,000 on extra nurses to re-enter and double-check the records in time. Or it could agree a transition service with the seller. For $85,000, the seller would keep its system running in the two homes for another 30 days, while the group’s own staff re-entered the records in normal hours. The next monthly meeting was in mid-June, two weeks before day one, which was too late to arrange either one.'),
          t('The director of care, who sat on the committee, didn’t want medication records re-entered under time pressure. The chief financial officer didn’t want to depend on the seller after the sale. They worked it through with each other, and the program director spoke only when they needed a fact.'),
          t('The committee chose the 30 days. That cost $55,000 less, but the group would rely on the seller for a month after the sale. So the committee set two conditions. The seller had to agree in writing before handover, covering system access, privacy and support. The director of care had to confirm that staff could reach accurate records from the first day.'),
          t('The group took over all six homes on 1 July, and staff could reach accurate records from the first day.'),
        ],
      },
    ],
    takeaway: 'When a program has a fixed date, such as day one of an acquisition, list what each function must have in place and whether it is on track. Put the requirement at risk on page one of the steering committee’s report, with the options, their costs and the decision you need. Keep the workstream detail behind that page.',
    description: 'A fictional aged care group is getting six homes ready for day one of an acquisition, and its 86-page pack hides the one decision it needs. An illustrative program delivery case.',
  },
]);

export const caseById = (id: CaseId) => cases.find((c) => c.id === id)!;
