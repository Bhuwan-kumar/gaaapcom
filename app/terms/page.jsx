import LegalPage from '@/components/LegalPage';
import { SITE } from '@/data/site';

export const metadata = { title: 'Terms & Conditions', alternates: { canonical: '/terms' } };

// Template text: have your legal advisor review before publishing.
const SECTIONS = [
  { heading: 'Use of this website', body: [`This website is operated by ${SITE.legalName}. By using it you agree to these terms.`] },
  { heading: 'No professional advice', body: ['Articles and information on this website are for general guidance only and do not constitute professional advice. Please consult us before acting on any information published here.'] },
  { heading: 'Engagements', body: ['Professional services are provided only under a signed engagement letter that sets out the scope, fees and responsibilities of each party.'] },
  { heading: 'Intellectual property', body: ['All content on this website, including text, graphics and logos, belongs to the firm or its licensors and may not be reproduced without permission.'] },
  { heading: 'Limitation of liability', body: ['We are not liable for any loss arising from the use of this website or reliance on its content, to the extent permitted by law.'] },
  { heading: 'Governing law', body: ['These terms are governed by the laws of India, and the courts of Mumbai shall have exclusive jurisdiction.'] },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" intro="The terms that govern your use of this website." updated="1 December 2026" sections={SECTIONS} />;
}
