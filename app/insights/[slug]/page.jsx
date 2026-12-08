import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ChevronRight, UserRound, ArrowRight } from 'lucide-react';
import InsightsSection from '@/components/InsightsSection';
import CTASection from '@/components/CTASection';
import { POSTS, getPost, formatDate } from '@/data/posts';
import { SERVICES } from '@/data/services';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: { type: 'article', title: post.title, description: post.excerpt, images: [post.image], publishedTime: post.date },
  };
}

function Block({ block, first }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'ul':
      return <ul>{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case 'quote':
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p className={first ? 'lead-p' : undefined}>{block.text}</p>;
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const sameCategory = POSTS.filter((p) => p.slug !== slug && p.category === post.category);
  const related = [...sameCategory, ...POSTS.filter((p) => p.slug !== slug && p.category !== post.category)].slice(0, 3);
  const initials = post.author.replace('CA ', '').split(' ').map((n) => n[0]).join('');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    image: post.image,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="article-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li><Link href="/">Home</Link></li>
              <li><ChevronRight size={14} /><Link href="/insights">Insights</Link></li>
              <li><ChevronRight size={14} /><span aria-current="page">{post.category}</span></li>
            </ol>
          </nav>
          <span className="featured-label">{post.category}</span>
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span><UserRound size={16} /> {post.author}</span>
            <span><Calendar size={16} /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
            <span><Clock size={16} /> {post.readTime}</span>
          </div>
          <div className="article-cover">
            <Image src={post.image} alt="" fill priority sizes="(max-width: 1400px) 100vw, 1280px" />
          </div>
        </div>
      </section>

      <section className="section article-wrap">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <article className="article-content">
                {post.content.map((b, i) => <Block key={i} block={b} first={i === 0} />)}
              </article>
              <div className="author-box">
                <span className="testimonial-avatar">{initials}</span>
                <div>
                  <strong>{post.author}</strong>
                  <p>Writes on {post.category.toLowerCase()} and compliance for Northbridge &amp; Co. This article is general guidance; speak to us about your specific situation.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <aside className="sidebar">
                <div className="side-cta">
                  <h3>Need advice on this?</h3>
                  <p>Our specialists can review your situation and recommend the right next step.</p>
                  <Link href="/contact#consultation" className="btn-nb btn-nb--brass w-100 justify-content-center">
                    Book a Consultation <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="side-box">
                  <h3>Related services</h3>
                  <ul className="side-links">
                    {SERVICES.slice(0, 5).map((s) => (
                      <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title} <ChevronRight size={16} /></Link></li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-ivory">
        <InsightsSection posts={related} eyebrow="Keep reading" title="Related articles" />
      </div>
      <div className="pt-5 bg-ivory" />
      <div className="bg-ivory"><CTASection /></div>
    </>
  );
}
