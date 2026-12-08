import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BlogCard from './BlogCard';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { POSTS } from '@/data/posts';

export default function InsightsSection({ posts = POSTS.slice(0, 3), title = 'Insights from our practice', eyebrow = 'Latest insights' }) {
  return (
    <section className="section insights-section">
      <div className="container">
        <div className="d-md-flex align-items-end justify-content-between mb-5 gap-4">
          <SectionHeading eyebrow={eyebrow} title={title} className="mb-0" />
          <Link href="/insights" className="btn-nb btn-nb--outline mt-3 mt-md-0">
            All articles <ArrowRight size={18} />
          </Link>
        </div>
        <div className="row g-4">
          {posts.map((post, i) => (
            <div className="col-lg-4 col-md-6" key={post.slug}>
              <Reveal delay={i * 90} className="h-100">
                <BlogCard post={post} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
