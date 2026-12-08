import LegalPage from '@/components/LegalPage';
import { SITE } from '@/data/site';

export const metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy-policy' } };

// Template text: have your legal advisor review before publishing.
const SECTIONS = [
  { heading: 'Information we collect', body: ['When you contact us or engage our services we collect details such as your name, email address, phone number, company information and any documents you choose to share with us.', 'Our website may also collect basic technical data such as browser type and pages visited to help us improve the site.'] },
  { heading: 'How we use your information', body: ['We use your information to respond to enquiries, deliver professional services, meet our statutory and regulatory obligations, and send updates you have asked to receive.'] },
  { heading: 'Confidentiality', body: ['As Chartered Accountants we are bound by the confidentiality requirements of the Code of Ethics issued by the Institute of Chartered Accountants of India. Client information is never sold or shared for marketing purposes.'] },
  { heading: 'Data security and retention', body: ['We store data on secure, access-controlled systems and retain records only for as long as required by law or for the purposes described here.'] },
  { heading: 'Your rights', body: [`You may request access to, correction of or deletion of your personal data, subject to legal retention requirements, by writing to ${SITE.email}.`] },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro="How we collect, use and protect your information." updated="1 December 2026" sections={SECTIONS} />;
}
