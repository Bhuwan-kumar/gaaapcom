import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import ProcessSteps from '@/components/ProcessSteps';
import Reveal from '@/components/Reveal';
import CTASection from '@/components/CTASection';
import { SERVICES } from '@/data/services';
import { IMAGES } from '@/data/images';

export const metadata = {
  title: 'Services',
  description:
    'Audit, taxation, GST, income tax, accounting, financial planning, company incorporation, corporate compliance, startup advisory, risk management and due diligence services.',
  alternates: { canonical: '/services' },
};

const MODELS = [
  {
    title: 'Compliance Retainer',
    text: 'For businesses that want every filing handled, every month.',
    points: ['Fixed monthly fee', 'Accounting, GST, TDS & ROC', 'Monthly MIS and review call', 'Dedicated engagement manager'],
  },
  {
    title: 'Partner Advisory',
    tag: 'Most chosen',
    featured: true,
    text: 'A senior partner as your ongoing financial sounding board.',
    points: ['Everything in Compliance Retainer', 'Quarterly strategy reviews', 'Tax planning and structuring', 'Board and investor reporting'],
  },
  {
    title: 'Project Engagement',
    text: 'For defined pieces of work with a clear start and finish.',
    points: ['Audits and certifications', 'Incorporation and registrations', 'Due diligence and valuations', 'Fixed project fee'],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Complete financial expertise under one roof."
        text="Twelve specialist practice areas, each led by a Chartered Accountant, all coordinated by a single partner who knows your business."
        image={IMAGES.servicesHero}
        crumbs={[{ label: 'Services' }]}
      />

      <section className="section bg-ivory">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="What we offer"
            title="Services built around how your business actually runs."
            text="Choose a single service or combine several. Either way, you get one point of contact and one consistent view of your finances."
          />
          <div className="row g-4">
            {SERVICES.map((s, i) => (
              <div className="col-lg-4 col-md-6" key={s.slug}>
                <Reveal delay={(i % 3) * 80} className="h-100">
                  <ServiceCard service={s} index={i} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Engagement models"
            title="Flexible ways to work together."
            text="Transparent scopes and fixed fees, agreed in writing before work begins."
          />
          <div className="row g-4 align-items-stretch">
            {MODELS.map((m, i) => (
              <div className="col-lg-4" key={m.title}>
                <Reveal delay={i * 90} className={`model-card ${m.featured ? 'is-featured' : ''}`}>
                  {m.tag && <span className="model-tag">{m.tag}</span>}
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <ul>
                    {m.points.map((p) => (
                      <li key={p}><Check size={16} strokeWidth={2.6} />{p}</li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps tinted />
      <div className="pt-5" />
      <CTASection title="Not sure which service you need? Let’s talk it through." />
    </>
  );
}
