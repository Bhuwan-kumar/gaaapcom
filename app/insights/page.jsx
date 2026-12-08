import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import InsightsGrid from '@/components/InsightsGrid';
import CTASection from '@/components/CTASection';
import { POSTS, formatDate } from '@/data/posts';
import { IMAGES } from '@/data/images';

export const metadata = {
  title: 'Insights',
  description:
    'Practical articles on GST, income tax, audit, accounting and startup finance from the Chartered Accountants at Northbridge & Co.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  const [featured, ...rest] = POSTS;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Clear thinking on tax, compliance and business finance."
        text="Practical guidance from our partners, written for founders, finance teams and business owners."
        image={IMAGES.insightsHero}
        crumbs={[{ label: 'Insights' }]}
      />

      <section className="section">
        <div className="container">
          <article className="featured-post mb-5">
            <div className="featured-post-img">
              <Image src={featured.image} alt="" fill priority sizes="(max-width: 992px) 100vw, 55vw" />
            </div>
            <div className="featured-post-body">
              <span className="featured-label">Featured · {featured.category}</span>
              <h2>
                <Link href={`/insights/${featured.slug}`} className="stretched-link">{featured.title}</Link>
              </h2>
              <p>{featured.excerpt}</p>
              <div className="blog-meta mb-4">
                <span><Calendar size={14} /> {formatDate(featured.date)}</span>
                <span><Clock size={14} /> {featured.readTime}</span>
              </div>
              <span className="link-arrow">Read the article <ArrowRight size={16} /></span>
            </div>
          </article>

          <SectionHeading eyebrow="Latest articles" title="Browse by topic" className="mb-4 mt-5 pt-3" />
          <InsightsGrid posts={rest} />
        </div>
      </section>

      <CTASection title="Have a question our articles don’t answer?" />
    </>
  );
}
