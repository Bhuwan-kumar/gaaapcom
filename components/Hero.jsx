import Image from 'next/image';
import Link from 'next/link';
import { IMAGES } from '@/data/images';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image src={IMAGES.hero} alt="Modern corporate tower" fill priority sizes="100vw" className="hero-img" />
      <div className="hero-overlay" />

      <div className="container position-relative text-center">
        <span className="hero-kicker">Chartered Accountants · Est. 2004</span>
        <h1 id="hero-title" className="hero-title">
          Building Financial Confidence.
          <em>Creating Business Growth.</em>
        </h1>
        <p className="hero-text mx-auto">
          A partner-led Chartered Accountant firm offering audit, taxation and advisory services that turn compliance into
          clarity, and clarity into better decisions.
        </p>
        <div className="d-flex flex-wrap gap-3 justify-content-center">
          <Link href="/services" className="btn-nb btn-nb--brass btn-nb--lg">
            Explore Our Services
          </Link>
          <Link href="/contact#consultation" className="btn-nb btn-nb--ghost-light btn-nb--lg">
            Schedule a Consultation
          </Link>
        </div>
      </div>

      <a href="#intro" className="scroll-cue" aria-label="Scroll to content">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}
