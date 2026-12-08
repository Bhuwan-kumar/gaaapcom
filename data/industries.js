import { Rocket, Building2, Factory, House, Hotel, ShoppingBag, HeartPulse, Store } from 'lucide-react';
import { IMAGES } from './images';

export const INDUSTRIES = [
  {
    slug: 'startups',
    title: 'Startups',
    icon: Rocket,
    image: IMAGES.indStartups,
    short: 'Investor-ready finance from day one.',
    description:
      'Founders need a finance function that scales with every round. We set up clean books, cap tables and compliance that stand up to investor diligence.',
    services: ['Incorporation', 'ESOP structuring', 'Virtual CFO', 'Fundraise support'],
  },
  {
    slug: 'corporate-businesses',
    title: 'Corporate Businesses',
    icon: Building2,
    image: IMAGES.indCorporate,
    short: 'Governance and assurance at scale.',
    description:
      'Listed and unlisted companies rely on us for statutory audits, IFC testing, transfer pricing and board-level reporting across multiple entities.',
    services: ['Statutory audit', 'IFC testing', 'Transfer pricing', 'ROC compliance'],
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    icon: Factory,
    image: IMAGES.indManufacturing,
    short: 'Cost control from plant to ledger.',
    description:
      'Inventory valuation, cost audits, GST across states and working-capital planning for manufacturers with complex supply chains.',
    services: ['Cost audit', 'Inventory valuation', 'Multi-state GST', 'CMA reports'],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    icon: House,
    image: IMAGES.indRealEstate,
    short: 'Project-wise clarity and RERA readiness.',
    description:
      'Project accounting, RERA certifications, revenue recognition and GST on works contracts for developers, builders and real estate funds.',
    services: ['RERA certification', 'Project accounting', 'GST on construction', 'JV structuring'],
  },
  {
    slug: 'hospitality',
    title: 'Hospitality',
    icon: Hotel,
    image: IMAGES.indHospitality,
    short: 'Margins that hold through every season.',
    description:
      'Hotels, restaurants and travel businesses trust us with revenue audits, outlet-level MIS, payroll and licensing across locations.',
    services: ['Revenue audit', 'Outlet MIS', 'Payroll', 'Licensing'],
  },
  {
    slug: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    icon: ShoppingBag,
    image: IMAGES.indRetail,
    short: 'Marketplace reconciliations, done right.',
    description:
      'We reconcile marketplace settlements, TCS credits and multi-channel inventory so D2C and retail brands always know their true margins.',
    services: ['Marketplace reconciliation', 'TCS credits', 'Inventory audit', 'Unit economics'],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    icon: HeartPulse,
    image: IMAGES.indHealthcare,
    short: 'Financial discipline for care providers.',
    description:
      'Hospitals, clinics, diagnostics and pharma companies work with us on billing audits, GST exemptions, trust compliance and expansion finance.',
    services: ['Billing audit', 'GST exemptions', 'Trust compliance', 'Expansion finance'],
  },
  {
    slug: 'smes',
    title: 'SMEs',
    icon: Store,
    image: IMAGES.indSme,
    short: 'Big-firm thinking, owner-friendly fees.',
    description:
      'Growing family businesses and MSMEs get a single partner for accounts, taxes, bank finance and succession planning, at fees that make sense.',
    services: ['Accounting', 'Tax planning', 'Bank finance', 'Succession planning'],
  },
];
