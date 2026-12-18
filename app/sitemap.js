import { SITE } from '@/lib/data';
import { SERVICES } from '@/lib/services';
import { visibleProjects, CASES } from '@/lib/portfolio';
import { INDUSTRIES, LOCATIONS, POSTS } from '@/lib/content';

export default function sitemap() {
  const u = (p) => `${SITE.url}${p}`;
  const now = new Date();
  const main = ['', '/services', '/portfolio', '/case-studies', '/packages', '/about', '/contact', '/blog', '/industries', '/locations', '/tools', '/tools/whatsapp-link-generator', '/tools/website-cost-calculator']
    .map((p) => ({ url: u(p), lastModified: now, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.8 }));
  return [
    ...main,
    ...SERVICES.map((s) => ({ url: u(`/services/${s.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.9 })),
    ...visibleProjects().map((p) => ({ url: u(`/portfolio/${p.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
    ...CASES.map((c) => ({ url: u(`/case-studies/${c.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
    ...INDUSTRIES.map((i) => ({ url: u(`/industries/${i.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
    ...LOCATIONS.map((l) => ({ url: u(`/locations/${l.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
    ...POSTS.map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: 'monthly', priority: 0.7 })),
    ...['/privacy', '/terms', '/refund'].map((p) => ({ url: u(p), changeFrequency: 'yearly', priority: 0.2 })),
  ];
}
