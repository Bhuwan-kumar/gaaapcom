import Image from 'next/image';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import Testimonial from '@/components/Testimonial';
import CTASection from '@/components/CTASection';
import { INDUSTRIES } from '@/data/industries';
import { IMAGES } from '@/data/images';

export const metadata = {
  title: 'Industries We Serve',
  description:
    'Sector-specialist accounting, tax and advisory for startups, corporates, manufacturing, real estate, hospitality, retail & e-commerce, healthcare and SMEs.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Deep sector knowledge. Sharper financial advice."
        text="Every industry has its own accounting standards, tax treatments and risks. Our teams are organised around them."
        image={IMAGES.industriesHero}
        crumbs={[{ label: 'Industries' }]}
      />

      <section className="section bg-ivory">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Sector expertise"
            title="Where our experience runs deepest."
            text="From pre-revenue startups to multi-plant manufacturers, we understand the numbers that matter in your sector."
          />
          <div className="row g-4">
            {INDUSTRIES.map(({ slug, title, description, image, icon: Icon, services }, i) => (
              <div className="col-md-6" key={slug}>
                <Reveal delay={(i % 2) * 90} className="h-100">
                  <article id={slug} className="industry-card">
                    <div className="industry-card-img">
                      <Image src={image} alt={`${title} industry`} fill sizes="(max-width: 768px) 100vw, 50vw" />
                    </div>
                    <div className="industry-card-body">
                      <span className="industry-card-icon"><Icon size={26} strokeWidth={1.6} /></span>
                      <h2>{title}</h2>
                      <p>{description}</p>
                      <ul className="tag-list" aria-label={`Key services for ${title}`}>
                        {services.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonial />
      <div className="pt-5" />
      <CTASection title="Looking for advisors who understand your industry?" />
    </>
  );
}
