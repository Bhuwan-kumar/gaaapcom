import { MapPin, Phone, Mail, Clock, CircleCheck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import SectionHeading from '@/components/SectionHeading';
import FAQ from '@/components/FAQ';
import Reveal from '@/components/Reveal';
import { SITE } from '@/data/site';
import { IMAGES } from '@/data/images';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Northbridge & Co. Chartered Accountants in Mumbai. Call, email, visit our office or request a free consultation with a partner.',
  alternates: { canonical: '/contact' },
};

const INFO = [
  { icon: MapPin, title: 'Visit our office', lines: [SITE.address.line1, SITE.address.line2] },
  { icon: Phone, title: 'Call us', lines: [SITE.phone], href: SITE.phoneHref },
  { icon: Mail, title: 'Email us', lines: [SITE.email], href: `mailto:${SITE.email}` },
  { icon: Clock, title: 'Office hours', lines: [SITE.hours, 'Sunday closed'] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s talk about your business."
        text="Whether it is a single filing or a long-term partnership, we would be glad to hear from you."
        image={IMAGES.contactHero}
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="pb-5">
        <div className="container">
          <div className="row g-4 contact-info-row">
            {INFO.map(({ icon: Icon, title, lines, href }, i) => (
              <div className="col-lg-3 col-sm-6" key={title}>
                <Reveal delay={i * 70} className="info-card">
                  <span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span>
                  <h3>{title}</h3>
                  {lines.map((l) => (href ? <a key={l} href={href}>{l}</a> : <p key={l}>{l}</p>))}
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-5" id="consultation">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="form-shell">
                <span className="eyebrow">Send us a message</span>
                <h2 className="section-title">Tell us what you need.</h2>
                <p className="section-text mb-4">Share a few details and the right specialist will get back to you within one working day.</p>
                <ContactForm />
              </div>
            </div>
            <div className="col-lg-5">
              <div className="consult-panel">
                <span className="eyebrow eyebrow--light">Free consultation</span>
                <h2>Book 30 minutes with a partner.</h2>
                <p>No sales pitch. Just an honest look at where you stand and what to do next.</p>
                <ul className="consult-list">
                  <li><CircleCheck size={18} /> Review of your current compliance status</li>
                  <li><CircleCheck size={18} /> Tax-saving and structuring opportunities</li>
                  <li><CircleCheck size={18} /> Clear scope, timeline and fixed-fee quote</li>
                  <li><CircleCheck size={18} /> In-person at BKC or over video call</li>
                </ul>
                <a href={SITE.phoneHref} className="btn-nb btn-nb--brass btn-nb--lg position-relative" style={{ zIndex: 1 }}>
                  <Phone size={18} /> Call {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-5">
        <div className="container">
          <div className="map-wrap">
            <iframe
              title={`Map showing ${SITE.name} office location`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <SectionHeading
                eyebrow="FAQs"
                title="Questions we are often asked."
                text="Can’t find what you are looking for? Call or message us and a team member will help."
              />
            </div>
            <div className="col-lg-7">
              <FAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
