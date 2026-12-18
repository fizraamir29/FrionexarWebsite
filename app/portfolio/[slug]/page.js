import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { visibleProjects, project } from '@/lib/portfolio';
import { svc } from '@/lib/services';
import { Icon, Wa } from '@/components/ui';
import { Crumbs, SecHead, WorkList, Cta, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return visibleProjects().map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const p = project((await params).slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.type}`, description: `${p.summary} Built by Frionexar Digital.`.slice(0, 152).replace(/\s\S*$/, '') + '…', alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: { images: [{ url: `/work/${p.slug}.webp`, width: 800, height: 500 }] } };
}

export default async function Project({ params }) {
  const p = project((await params).slug);
  if (!p) notFound();
  const related = visibleProjects().filter((x) => x.slug !== p.slug && x.cat.some((c) => p.cat.includes(c))).slice(0, 3).map((x) => x.slug);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${p.name} website`, about: p.industry, url: `${SITE.url}/portfolio/${p.slug}`, image: `${SITE.url}/work/${p.slug}.webp`, creator: { '@id': `${SITE.url}/#org` }, description: p.summary }} />
      <section className="ph">
        <div className="wrap">
          <Crumbs items={[['Portfolio', '/portfolio'], [p.name, `/portfolio/${p.slug}`]]} />
          <p className="pill"><span className="spark" aria-hidden="true">✦</span> {p.type} · {p.country}</p>
          <h1 className="display">{p.name}</h1>
          <p className="lead">{p.summary}</p>
          <div className="row">
            <a className="btn" href={p.url} target="_blank" rel="noopener">Visit live site <Icon n="ur" s={18} /></a>
            <a className="btn line" href={wa(`I saw your ${p.name} project`)} target="_blank" rel="noopener noreferrer"><Wa s={18} /> I want something similar</a>
          </div>
        </div>
      </section>
      <section className="s tight">
        <div className="wrap">
          <div className="shot big rv">
            <div className="bar" aria-hidden="true"><i /><i /><i /><span>{p.url.replace(/^https?:\/\//, '')}</span></div>
            <Image src={`/work/${p.slug}.webp`} alt={`${p.name} homepage — ${p.type} by Frionexar Digital`} width={800} height={500} priority sizes="(max-width: 1100px) 94vw, 1040px" />
          </div>
        </div>
      </section>
      <section className="s">
        <div className="wrap detail">
          <div className="prose rv">
            <h2 className="display sm">What we <span className="hl">built</span></h2>
            <ul className="ticks">{p.built.map((b) => <li key={b}><Icon n="check" s={18} /> {b}</li>)}</ul>
          </div>
          <aside className="side rv">
            <h3>Project details</h3>
            <dl className="facts">
              <dt>Client</dt><dd>{p.name}</dd><dt>Industry</dt><dd>{p.industry}</dd><dt>Type</dt><dd>{p.type}</dd><dt>Country</dt><dd>{p.country}</dd>
              <dt>Services</dt><dd>{p.services.map((s) => svc(s)).filter(Boolean).map((s, i) => <span key={s.slug}>{i ? ', ' : ''}<Link href={`/services/${s.slug}`}>{s.title}</Link></span>)}</dd>
            </dl>
          </aside>
        </div>
      </section>
      {related.length > 0 && <section className="s tint"><div className="wrap"><SecHead eyebrow="More work" title="Related" hl="projects" /><WorkList slugs={related} /></div></section>}
      <Cta title="Want a website" hl="like this?" ctx={`${p.name} project page`} />
    </>
  );
}
