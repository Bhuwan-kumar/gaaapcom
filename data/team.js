import { IMAGES } from './images';

// Placeholder people and portraits: replace with your partners' names, credentials and photos.
export const FOUNDER = {
  name: 'CA Vikram Mehra',
  role: 'Founder & Managing Partner',
  image: IMAGES.founder,
  credentials: ['FCA, ICAI', 'DISA (ICAI)', 'Registered Valuer (SFA)', 'B.Com (Hons), University of Mumbai'],
  bio: [
    'Vikram founded Northbridge & Co. in 2004 after a decade with a Big Four firm, with a simple belief: growing businesses deserve the same rigour as large corporates, delivered with far more personal attention.',
    'He leads the firm’s audit and advisory practice and has guided more than 200 companies through statutory audits, fundraises, restructurings and acquisitions. He is a regular speaker at ICAI study circles on financial reporting and governance.',
  ],
  quote:
    'Good accounting is not about the past. It is the most reliable way to make decisions about the future.',
};

export const TEAM = [
  {
    name: 'CA Ananya Iyer',
    role: 'Partner, Audit & Assurance',
    image: IMAGES.team1,
    bio: '14 years leading statutory and IFC audits for manufacturing and listed companies.',
  },
  {
    name: 'CA Rohan Desai',
    role: 'Partner, Direct Tax',
    image: IMAGES.team2,
    bio: 'Specialist in corporate tax, transfer pricing and appellate representation.',
  },
  {
    name: 'CA Meera Kapoor',
    role: 'Director, Advisory',
    image: IMAGES.team3,
    bio: 'Leads due diligence, valuations and virtual CFO engagements for startups.',
  },
  {
    name: 'CA Karan Shah',
    role: 'Senior Manager, GST',
    image: IMAGES.team4,
    bio: 'Runs GST compliance and litigation support for multi-state businesses.',
  },
];

export const MILESTONES = [
  { year: '2004', text: 'Firm founded in Mumbai with a team of four.' },
  { year: '2010', text: 'Peer review certification and first listed-company audit.' },
  { year: '2016', text: 'Dedicated startup and advisory practice launched.' },
  { year: '2019', text: 'Fully cloud-based delivery with secure client portal.' },
  { year: '2024', text: 'Crossed 800 active clients across 14 states.' },
];
