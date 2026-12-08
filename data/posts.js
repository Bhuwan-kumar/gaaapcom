import { IMAGES } from './images';

// Content blocks: { type: 'p' | 'h2' | 'ul' | 'quote', text | items }
export const POSTS = [
  {
    slug: 'gst-itc-reconciliation-habits',
    title: 'GST Input Tax Credit: Five Reconciliation Habits That Prevent Notices',
    category: 'GST',
    date: '2026-11-24',
    readTime: '6 min read',
    image: IMAGES.post1,
    author: 'CA Karan Shah',
    excerpt:
      'Most GST notices trace back to mismatched credits. These five monthly habits keep your ITC claims aligned with GSTR-2B and your working capital intact.',
    content: [
      { type: 'p', text: 'Input tax credit is often the single largest receivable on a growing company’s balance sheet, yet it is rarely managed with the same discipline as customer collections. When credits claimed in GSTR-3B drift away from what suppliers have reported, the result is a notice, interest and blocked cash.' },
      { type: 'h2', text: '1. Reconcile against GSTR-2B every month' },
      { type: 'p', text: 'Treat the auto-drafted GSTR-2B statement as the source of truth for eligible credit. Reconcile it against your purchase register before filing GSTR-3B, not at year end.' },
      { type: 'h2', text: '2. Follow up with suppliers early' },
      { type: 'p', text: 'Missing invoices are usually a supplier filing problem. A short monthly report of unmatched invoices, shared with procurement, resolves most gaps within one cycle.' },
      { type: 'h2', text: '3. Track blocked and ineligible credits separately' },
      { type: 'ul', items: ['Credits on items blocked under Section 17(5)', 'Credits relating to exempt supplies', 'Credits on invoices older than the statutory time limit'] },
      { type: 'h2', text: '4. Match payments to the 180-day rule' },
      { type: 'p', text: 'Credit must be reversed if a supplier is not paid within 180 days of the invoice date. An ageing report linked to your ITC ledger makes this automatic.' },
      { type: 'quote', text: 'GST compliance works best as a monthly process. Deadlines are only stressful when the work starts on the due date.' },
      { type: 'h2', text: '5. Document everything for the annual return' },
      { type: 'p', text: 'Keep a reconciliation file for each month. When the annual return and any departmental queries arrive, the explanation is already written.' },
    ],
  },
  {
    slug: 'old-vs-new-tax-regime-framework',
    title: 'Old vs New Tax Regime: A Practical Framework for Salaried Professionals',
    category: 'Income Tax',
    date: '2026-11-10',
    readTime: '5 min read',
    image: IMAGES.post2,
    author: 'CA Rohan Desai',
    excerpt:
      'Instead of chasing headline slab rates, compare the regimes using your actual deductions. Here is a simple framework to make the call each year.',
    content: [
      { type: 'p', text: 'Every year salaried taxpayers face the same choice, and every year the answer depends less on the slab rates and more on the deductions you genuinely use.' },
      { type: 'h2', text: 'Start with your real deductions' },
      { type: 'p', text: 'List only the deductions you will actually claim: house rent allowance, home-loan interest, Section 80C investments, health insurance and similar items. Investments made purely to save tax should be judged on their own merits.' },
      { type: 'h2', text: 'Run both computations side by side' },
      { type: 'p', text: 'Compute tax under both regimes using current-year slabs, the standard deduction and any rebate available. The difference, not the rate, is what matters.' },
      { type: 'ul', items: ['High deductions (rent, home loan, full 80C): the old regime often wins', 'Few deductions or a simple salary structure: the new regime is usually lower', 'Close call: favour simplicity and liquidity'] },
      { type: 'h2', text: 'Revisit the choice every year' },
      { type: 'p', text: 'Salaried individuals without business income can generally switch regimes each year when filing. Review your choice whenever your salary structure, housing or loans change.' },
    ],
  },
  {
    slug: 'private-limited-llp-or-opc',
    title: 'Private Limited, LLP or OPC? Choosing the Right Structure for Your Startup',
    category: 'Startups',
    date: '2026-10-28',
    readTime: '7 min read',
    image: IMAGES.post3,
    author: 'CA Meera Kapoor',
    excerpt:
      'The structure you choose on day one shapes how you raise money, pay taxes and bring in partners. A founder’s guide to making the decision.',
    content: [
      { type: 'p', text: 'Choosing a legal structure feels like paperwork, but it quietly decides how easily you can raise capital, issue ESOPs and eventually exit.' },
      { type: 'h2', text: 'Private limited company' },
      { type: 'p', text: 'The default for venture-backed startups. Investors can hold equity, ESOP pools are straightforward, and DPIIT recognition opens access to startup benefits. Compliance is heavier, with a mandatory audit and annual ROC filings.' },
      { type: 'h2', text: 'Limited Liability Partnership' },
      { type: 'p', text: 'Well suited to professional firms and bootstrapped service businesses. Compliance is lighter and profits can be distributed without dividend tax at the entity level, but equity investors generally prefer companies.' },
      { type: 'h2', text: 'One Person Company' },
      { type: 'p', text: 'Useful for solo founders who want limited liability. It can be converted into a private limited company once you add co-founders or raise capital.' },
      { type: 'quote', text: 'If you expect to raise external equity within two years, start as a private limited company. Converting later costs more than the compliance you save.' },
    ],
  },
  {
    slug: 'what-investors-look-for-in-due-diligence',
    title: 'What Investors Actually Look for in Financial Due Diligence',
    category: 'Advisory',
    date: '2026-10-14',
    readTime: '6 min read',
    image: IMAGES.post4,
    author: 'CA Vikram Mehra',
    excerpt:
      'Quality of earnings, working capital and tax exposure: the three areas where deals are won, repriced or lost, and how to prepare for each.',
    content: [
      { type: 'p', text: 'Financial due diligence is rarely about catching fraud. It is about whether the earnings you present are sustainable, repeatable and correctly measured.' },
      { type: 'h2', text: 'Quality of earnings' },
      { type: 'p', text: 'Investors normalise EBITDA for one-off items, related-party transactions and accounting policy choices. Expect every adjustment you make to be challenged, so document it before they ask.' },
      { type: 'h2', text: 'Working capital' },
      { type: 'p', text: 'A normalised working-capital peg often moves the final price more than the headline valuation. Clean receivable ageing and inventory records are your best defence.' },
      { type: 'h2', text: 'Tax exposure' },
      { type: 'ul', items: ['Pending assessments and notices', 'GST credit mismatches', 'TDS defaults on vendor and salary payments', 'Valuation support for past share issues'] },
      { type: 'p', text: 'A vendor due diligence report, prepared before you open a data room, lets you fix issues on your own timeline rather than the buyer’s.' },
    ],
  },
  {
    slug: 'faster-month-end-close',
    title: 'Building a Month-End Close That Takes Days, Not Weeks',
    category: 'Accounting',
    date: '2026-09-30',
    readTime: '5 min read',
    image: IMAGES.post5,
    author: 'CA Ananya Iyer',
    excerpt:
      'A fast, reliable close is the foundation for good decisions. The checklist, owners and automation we use to close client books in five working days.',
    content: [
      { type: 'p', text: 'If management reports arrive three weeks after month end, they describe history rather than guide decisions. A disciplined close changes that.' },
      { type: 'h2', text: 'Publish a close calendar' },
      { type: 'p', text: 'Every task gets an owner and a working day: bank reconciliations on day one, accruals on day two, reviews on day four, reporting on day five.' },
      { type: 'h2', text: 'Automate the repetitive work' },
      { type: 'ul', items: ['Bank feeds and auto-matching rules', 'Recurring journal templates', 'Marketplace and payment-gateway settlement imports'] },
      { type: 'h2', text: 'Review variances, not every entry' },
      { type: 'p', text: 'Compare each line against budget and the prior month. Investigate the movements that matter and move on.' },
    ],
  },
  {
    slug: 'internal-financial-controls-board-checklist',
    title: 'Internal Financial Controls: A Board-Level Checklist',
    category: 'Audit',
    date: '2026-09-16',
    readTime: '6 min read',
    image: IMAGES.post6,
    author: 'CA Ananya Iyer',
    excerpt:
      'Directors are accountable for the adequacy of internal financial controls. Ten questions every board should be able to answer with confidence.',
    content: [
      { type: 'p', text: 'Internal financial controls protect assets, prevent errors and make financial statements reliable. Under the Companies Act, directors are responsible for confirming they are adequate and operating effectively.' },
      { type: 'h2', text: 'Questions every board should ask' },
      { type: 'ul', items: ['Is there a documented risk-control matrix for key processes?', 'Who can create vendors and approve payments, and are those roles separate?', 'How are system access rights reviewed?', 'Are reconciliations reviewed and signed off on time?', 'How are exceptions and overrides reported?'] },
      { type: 'h2', text: 'Testing, not just documenting' },
      { type: 'p', text: 'A control that exists only in a policy manual offers no comfort. Periodic walkthroughs and sample testing show whether controls actually operate.' },
      { type: 'quote', text: 'The best control environments are boring: clear ownership, consistent evidence and very few surprises.' },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
