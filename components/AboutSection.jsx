import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { IMAGES } from '@/data/images';
import { SITE } from '@/data/site';

const POINTS = [
  'A named partner on every engagement',
  'Fixed, transparent fees agreed up front',
  'Cloud-first delivery with secure document portal',
  'Monthly reporting rhythm, not year-end surprises',
];

export default function AboutSection({ showButton = true }) {
  return (
    <section className="section about-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <Reveal className="about-media">
              <div className="about-img-main">
                <Image src={IMAGES.aboutMain} alt="Northbridge partners in a client strategy meeting" fill sizes="(max-width: 992px) 100vw, 45vw" />
              </div>
              <div className="about-img-small">
                <Image src={IMAGES.aboutSmall} alt="Financial statements and calculator on a desk" fill sizes="260px" />
              </div>
              <div className="about-badge">
                <span className="about-badge-year">Est. {SITE.founded}</span>
                <span className="about-badge-text">Two decades of trusted counsel</span>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-6">
            <Reveal delay={120}>
              <span className="eyebrow">Who we are</span>
              <h2 className="section-title">
                A modern practice with an old-fashioned commitment to rigour.
              </h2>
              <p className="section-text">
                Northbridge &amp; Co. brings together Chartered Accountants, tax specialists and financial advisors who believe
                accounting should help a business move forward, not just look back. We combine the depth of a large firm with
                the attention of a boutique practice.
              </p>
              <p className="section-text">
                Whether you are filing your first GST return or preparing for an acquisition, you get senior judgement,
                straight answers and work delivered on time.
              </p>
              <ul className="check-list">
                {POINTS.map((p) => (
                  <li key={p}><span><Check size={15} strokeWidth={2.6} /></span>{p}</li>
                ))}
              </ul>
              {showButton && (
                <div className="d-flex flex-wrap align-items-center gap-4 mt-4">
                  <Link href="/about" className="btn-nb btn-nb--ink">
                    More about the firm <ArrowRight size={18} />
                  </Link>
                  <div className="signature">
                    <span className="signature-name">Vikram Mehra</span>
                    <span className="signature-role">FCA · Managing Partner</span>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
