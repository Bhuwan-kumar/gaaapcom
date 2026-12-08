'use client';

import { useMemo, useState } from 'react';
import BlogCard from './BlogCard';

export default function InsightsGrid({ posts }) {
  const categories = useMemo(() => ['All', ...new Set(posts.map((p) => p.category))], [posts]);
  const [active, setActive] = useState('All');
  const list = active === 'All' ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter articles by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-btn ${active === c ? 'active' : ''}`}
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="row g-4">
        {list.map((post) => (
          <div className="col-lg-4 col-md-6" key={post.slug}>
            <BlogCard post={post} />
          </div>
        ))}
      </div>
    </>
  );
}
