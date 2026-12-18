import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { CASES } from '@/lib/portfolio';
import { Icon, Wa } from '@/components/ui';
import { Crumbs, CaseCard, SecHead, Cta, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return CASES.map((c) => ({ slug: c.slug })); }
const get = (s) => CASES.find((c) => c.slug === s);

export async function generateMetadata({ params }) {
  const c = get((await params).slug);
  if (!c) return {};
  return { title: `${c.client} Case Study`, description: `${c.headline}. ${c.challenge}`.slice(0, 152).replace(/\s\S*$/, '') + '…', alternates: { canonical: `/case-studies/${c.slug}` } };
}

export default async function Case({ params }) {
  const c = get((await params).slug);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: `${c.client}: ${c.headline}`, author: { '@id': `${SITE.url}/#org` }, publisher: { '@id': `${SITE.url}/#org` }, url: `${SITE.url}/case-studies/${c.slug}`, about: c.industry }} />
      <section className="ph">
        <div className="wrap">
          <Crumbs items={[['Results', '/case-studies'], [c.client, `/case-studies/${c.slug}`]]} />
          <p className="pill"><span className="spark" aria-hidden="true">✦</span> {c.industry} · Meta Ads</p>
          <h1 className="display">{c.client}: <span className="hl">{c.headline}</span></h1>
          <div className="stats three">{c.stats.map(([n, l]) => <div key={l} className="stat"><strong className="display">{n}</strong><span>{l}</span></div>)}</div>
        </div>
      </section>
      <section className="s">
        <div className="wrap narrow prose">
          <h2 className="display sm">The <span className="hl">challenge</span></h2><p>{c.challenge}</p>
          <h2 className="display sm">What we <span className="hl">did</span></h2>
          <ul className="ticks">{c.did.map((d) => <li key={d}><Icon n="check" s={18} /> {d}</li>)}</ul>
          <h2 className="display sm">The <span className="hl">result</span></h2><p>{c.result}</p>
          <p className="muted small">Figures rounded from Meta Ads Manager, shared with client permission. Results vary by industry, offer and budget.</p>
          <a className="btn wa-btn" href={wa(`I read the ${c.client} case study`)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Get a plan like this</a>
        </div>
      </section>
      <section className="s tint"><div className="wrap"><SecHead eyebrow="More results" title="Other" hl="case studies" />
        <div className="case-grid">{CASES.filter((x) => x.slug !== c.slug).map((x, i) => <CaseCard key={x.slug} c={x} i={i} />)}</div></div></section>
      <Cta ctx={`${c.client} case study`} />
    </>
  );
}
