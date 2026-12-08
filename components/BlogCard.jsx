import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { formatDate } from '@/data/posts';

export default function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <div className="blog-card-img">
        <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        <span className="blog-cat">{post.category}</span>
      </div>
      <div className="blog-card-body">
        <div className="blog-meta">
          <span><Calendar size={14} /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
          <span><Clock size={14} /> {post.readTime}</span>
        </div>
        <h3 className="blog-title">
          <Link href={`/insights/${post.slug}`} className="stretched-link">{post.title}</Link>
        </h3>
        <p className="blog-excerpt">{post.excerpt}</p>
        <span className="service-more">Read article <ArrowUpRight size={16} /></span>
      </div>
    </article>
  );
}
