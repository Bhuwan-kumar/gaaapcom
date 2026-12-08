import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceCard from './ServiceCard';
import Reveal from './Reveal';
import { SERVICES } from '@/data/services';

export default function ServicesShowcase() {
  const featured = SERVICES.filter((s) => s.featured);

  return (
    <section className="section services-showcase">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="showcase-intro">
              <span className="eyebrow">What we do</span>
              <h2 className="section-title">Specialist services. One accountable partner.</h2>
              <p className="section-text">
                From statutory audits to startup fundraises, every practice area is led by a Chartered Accountant who knows
                your file and answers your calls.
              </p>
              <div className="showcase-mini">
                {SERVICES.filter((s) => !s.featured).slice(0, 6).map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="chip-link">{s.title}</Link>
                ))}
              </div>
              <Link href="/services" className="btn-nb btn-nb--ink mt-4">
                View all 12 services <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="row g-4">
              {featured.map((s, i) => (
                <div className="col-md-6" key={s.slug}>
                  <Reveal delay={(i % 2) * 100} className="h-100">
                    <ServiceCard service={s} index={i} />
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
