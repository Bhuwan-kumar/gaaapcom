import { SITE } from '@/data/site';
import { SERVICES } from '@/data/services';
import { POSTS } from '@/data/posts';

export default function sitemap() {
  const pages = ['', '/about', '/services', '/industries', '/insights', '/contact', '/privacy-policy', '/terms'];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.8 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/insights/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
