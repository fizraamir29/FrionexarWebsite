import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { INDUSTRIES } from '@/lib/content';
import { svc } from '@/lib/services';
import { CASES } from '@/lib/portfolio';
import { Icon, Wa } from '@/components/ui';
import { PageHero, SecHead, ServiceCards, WorkList, CaseCard, Cta, Process, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return INDUSTRIES.map((i) => ({ slug: i.slug })); }
const get = (s) => INDUSTRIES.find((i) => i.slug === s);

export async function generateMetadata({ params }) {
  const i = get((await params).slug);
  if (!i) return {};
  return { title: `Marketing for ${i.title}`, description: `${i.intro.slice(0, 150).replace(/\s\S*$/, '')}…`, alternates: { canonical: `/industries/${i.slug}` } };
}

export default async function Industry({ params }) {
  const i = get((await params).slug);
  if (!i) notFound();
  const cases = CASES.filter((c) => (i.cases || []).includes(c.slug));
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: i.h1, provider: { '@id': `${SITE.url}/#org` }, areaServed: 'Karachi', audience: { '@type': 'BusinessAudience', name: i.title }, url: `${SITE.url}/industries/${i.slug}` }} />
      <PageHero crumbs={[['Industries', '/industries'], [i.title, `/industries/${i.slug}`]]} eyebrow={i.title} title={i.h1} lead={i.intro}>
        <div className="row"><a className="btn" href={wa(`${i.title} marketing`)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Talk to us</a><Link className="btn line" href="/portfolio">See our work <Icon n="arrow" s={18} /></Link></div>
      </PageHero>
      <section className="s"><div className="wrap">
        <SecHead eyebrow="What works" title="Growth playbook for" hl={i.title.toLowerCase()} />
        <ul className="why-list">{i.points.map((p, k) => <li key={p} className="rv" style={{ '--d': `${k * 70}ms` }}><Icon n="check" s={20} /><div><h3>{p}</h3></div></li>)}</ul>
      </div></section>
      {cases.length > 0 && <section className="s tint"><div className="wrap"><SecHead eyebrow="Proof" title="Results in" hl="this industry" /><div className="case-grid">{cases.map((c, k) => <CaseCard key={c.slug} c={c} i={k} />)}</div></div></section>}
      {i.work && <section className="s"><div className="wrap"><SecHead eyebrow="Portfolio" title="Websites we built" hl="for this industry" /><WorkList slugs={i.work} /></div></section>}
      <section className="s tint"><div className="wrap"><SecHead eyebrow="Services" title="Recommended" hl="services" /><ServiceCards items={i.services.map(svc).filter(Boolean)} /></div></section>
      <Process />
      <Cta ctx={`${i.title} industry page`} />
    </>
  );
}
