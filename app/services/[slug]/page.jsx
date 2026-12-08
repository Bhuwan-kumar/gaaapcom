import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ArrowRight, ChevronRight, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProcessSteps from '@/components/ProcessSteps';
import CTASection from '@/components/CTASection';
import { SERVICES, getService } from '@/data/services';
import { IMAGES } from '@/data/images';
import { SITE } from '@/data/site';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={service.title}
        text={service.short}
        image={IMAGES.servicesHero}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      />

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="detail-img">
                <Image src={service.image} alt={service.title} fill priority sizes="(max-width: 992px) 100vw, 60vw" />
              </div>
              <div className="detail-body">
                <span className="eyebrow"><Icon size={16} /> Overview</span>
                <h2>Our approach to {service.title}</h2>
                <p>{service.description}</p>
                <p>
                  Each engagement is led by a partner with specialist experience in this area, supported by a dedicated
                  manager who becomes your day-to-day contact. You receive a written scope, a timeline and a fixed fee before
                  work begins.
                </p>

                <h2>What’s included</h2>
                <ul className="feature-grid">
                  {service.features.map((f) => (
                    <li key={f}><span><Check size={14} strokeWidth={3} /></span>{f}</li>
                  ))}
                </ul>

                <h2>Why clients choose us for this</h2>
                <p>
                  We combine technical depth with a practical understanding of how businesses operate. That means fewer
                  queries from authorities, cleaner audit trails and advice that is easy to act on. Throughout the engagement
                  you will have direct access to the partner responsible for your work.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <aside className="sidebar">
                <div className="side-box">
                  <h3>All services</h3>
                  <ul className="side-links">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className={s.slug === slug ? 'active' : ''} aria-current={s.slug === slug ? 'page' : undefined}>
                          {s.title} <ChevronRight size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="side-cta">
                  <h3>Talk to a specialist</h3>
                  <p>Get a free 30-minute consultation with a partner who leads this practice area.</p>
                  <Link href="/contact#consultation" className="btn-nb btn-nb--brass w-100 justify-content-center mb-3">
                    Book a Consultation <ArrowRight size={18} />
                  </Link>
                  <a href={SITE.phoneHref} className="btn-nb btn-nb--ghost-light w-100 justify-content-center">
                    <Phone size={17} /> {SITE.phone}
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps tinted />
      <div className="pt-5" />
      <CTASection />
    </>
  );
}
