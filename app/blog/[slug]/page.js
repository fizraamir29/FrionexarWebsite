import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { POSTS, post } from '@/lib/content';
import { Icon, Wa } from '@/components/ui';
import { Crumbs, Cta, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const p = post((await params).slug);
  if (!p) return {};
  return { title: p.title.length > 48 ? { absolute: p.title } : p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', title: p.title, description: p.excerpt, publishedTime: p.date } };
}

export default async function Post({ params }) {
  const p = post((await params).slug);
  if (!p) notFound();
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: SITE.name, url: SITE.url }, publisher: { '@id': `${SITE.url}/#org` }, mainEntityOfPage: `${SITE.url}/blog/${p.slug}` }} />
      <article>
        <section className="ph">
          <div className="wrap narrow">
            <Crumbs items={[['Blog', '/blog'], [p.title, `/blog/${p.slug}`]]} />
            <p className="muted small">Guide · Frionexar Digital, Karachi</p>
            <h1 className="display post-h">{p.title}</h1>
            <p className="lead">{p.excerpt}</p>
          </div>
        </section>
        <section className="s tight">
          <div className="wrap narrow prose">
            {p.body.map(([t, c], i) => t === 'h2' ? <h2 key={i}>{c}</h2> : t === 'ul' ? <ul key={i}>{c.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{c}</p>)}
            <div className="note-box">
              <p><b>Need help with this?</b> Our Karachi team can do it for you.</p>
              <a className="btn wa-btn" href={wa(`blog: ${p.title}`)} target="_blank" rel="noopener noreferrer"><Wa s={18} /> Ask us on WhatsApp</a>
            </div>
            <h2>Keep reading</h2>
            <ul className="link-list">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`}>{m.title} <Icon n="ur" s={16} /></Link></li>)}</ul>
          </div>
        </section>
      </article>
      <Cta />
    </>
  );
}
