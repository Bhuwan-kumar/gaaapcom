import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { SITE } from '@/data/site';

export default function CTASection({
  title = 'Let’s make your next financial decision a confident one.',
  text = 'Book a 30-minute consultation with a partner. We will review where you are, flag what needs attention and outline a clear plan, with no obligation.',
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <Image src={IMAGES.ctaBg} alt="" fill sizes="100vw" className="cta-img" />
          <div className="cta-overlay" />
          <div className="cta-content">
            <span className="eyebrow eyebrow--light">Start the conversation</span>
            <h2 className="cta-title">{title}</h2>
            <p className="cta-text">{text}</p>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/contact#consultation" className="btn-nb btn-nb--brass btn-nb--lg">
                Schedule a Consultation <ArrowRight size={18} />
              </Link>
              <a href={SITE.phoneHref} className="btn-nb btn-nb--ghost-light btn-nb--lg">
                <Phone size={18} /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
