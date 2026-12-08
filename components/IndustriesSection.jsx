import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { INDUSTRIES } from '@/data/industries';

export default function IndustriesSection() {
  return (
    <section className="section industries-section">
      <div className="container">
        <div className="d-lg-flex align-items-end justify-content-between gap-5 mb-5">
          <SectionHeading
            eyebrow="Industry expertise"
            title="Sector knowledge that shows up in the details."
            className="mb-0"
          />
          <p className="section-text industries-lead">
            Each industry has its own tax treatments, reporting standards and risks. Our teams are organised around them.
          </p>
        </div>

        <div className="row g-4">
          {INDUSTRIES.map(({ slug, title, short, image, icon: Icon }, i) => (
            <div className="col-lg-3 col-sm-6" key={slug}>
              <Reveal delay={(i % 4) * 70} className="h-100">
                <Link href={`/industries#${slug}`} className="industry-tile">
                  <Image src={image} alt="" fill sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 25vw" />
                  <span className="industry-tile-shade" />
                  <span className="industry-tile-icon"><Icon size={20} strokeWidth={1.8} /></span>
                  <span className="industry-tile-body">
                    <span className="industry-tile-title">{title}</span>
                    <span className="industry-tile-text">{short}</span>
                  </span>
                  <span className="industry-tile-arrow"><ArrowUpRight size={18} /></span>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
