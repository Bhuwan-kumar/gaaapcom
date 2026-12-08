import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service, index }) {
  const { slug, title, short, icon: Icon } = service;
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon size={24} strokeWidth={1.7} /></span>
        {index !== undefined && <span className="service-index">{String(index + 1).padStart(2, '0')}</span>}
      </div>
      <h3 className="service-title">
        <Link href={`/services/${slug}`} className="stretched-link">{title}</Link>
      </h3>
      <p className="service-text">{short}</p>
      <span className="service-more">
        Learn more <ArrowUpRight size={16} />
      </span>
    </article>
  );
}
