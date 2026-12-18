import Link from 'next/link';
import { POSTS } from '@/lib/content';
import { Icon } from '@/components/ui';
import { PageHero, Cta } from '@/components/Blocks';

export const metadata = {
  title: 'Blog: Website, SEO & Ads Guides',
  description: 'Practical guides on website costs, Facebook ads budgets, Google Maps ranking and digital growth for businesses in Karachi and Pakistan.',
  alternates: { canonical: '/blog' },
};

export default function Blog() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero crumbs={[['Blog', '/blog']]} eyebrow="Guides & insights" title="Learn &" hl="grow" lead="Straight answers to the questions Karachi business owners ask us every week." />
      <section className="s tight"><div className="wrap posts">
        {posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="post rv"><span className="muted small">Guide · Frionexar Digital</span><h2 className="h3">{p.title}</h2><p>{p.excerpt}</p><span className="more">Read article <Icon n="ur" s={16} /></span></Link>)}
      </div></section>
      <Cta />
    </>
  );
}
