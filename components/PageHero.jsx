import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, text, image, crumbs = [] }) {
  return (
    <section className="page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" className="page-hero-img" />
      <div className="page-hero-overlay" />
      <div className="container position-relative">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li><Link href="/">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label}>
                <ChevronRight size={14} aria-hidden="true" />
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
        <h1 className="page-hero-title">{title}</h1>
        {text && <p className="page-hero-text">{text}</p>}
      </div>
    </section>
  );
}
