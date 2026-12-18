import Image from 'next/image';
import { SITE } from '@/lib/data';
import { visibleProjects, CATEGORIES, CASES, SOCIAL_WORK } from '@/lib/portfolio';
import { PageHero, SecHead, CaseCard, Cta, JsonLd } from '@/components/Blocks';
import PortfolioGrid from '@/components/PortfolioGrid';
import { Icon } from '@/components/ui';

export const metadata = {
  title: 'Portfolio — Websites, Stores & Campaigns We Built',
  description: 'Live websites, e-commerce stores, booking platforms and Meta Ads campaigns built by Frionexar Digital for clients in Pakistan, UAE, Saudi Arabia, UK, Greece and USA.',
  alternates: { canonical: '/portfolio' },
};

export default function Portfolio() {
  const items = visibleProjects();
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Frionexar Digital Portfolio', url: `${SITE.url}/portfolio`, hasPart: items.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: `${SITE.url}/portfolio/${p.slug}` })) }} />
      <PageHero crumbs={[['Portfolio', '/portfolio']]} eyebrow={`${items.length} live projects · 6 countries`} title="Our" hl="work" lead="Websites, stores and booking platforms we designed and built — plus the campaigns and content that brought them customers." />
      <section className="s tight">
        <div className="wrap"><PortfolioGrid items={items} cats={CATEGORIES} /></div>
      </section>
      <section className="s tint">
        <div className="wrap">
          <SecHead eyebrow="Ads & growth" title="Campaign" hl="results" />
          <div className="case-grid">{CASES.map((c, i) => <CaseCard key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>
      <section className="s">
        <div className="wrap">
          <SecHead eyebrow="Social media & reels" title="Pages we" hl="manage" />
          <div className="reels">
            {SOCIAL_WORK.map((r, i) => (
              <a key={r.name + r.kind} href={SITE.ig} target="_blank" rel="noopener noreferrer" aria-label={`${r.name}: ${r.kind} — see more on our Instagram`} className={`reel rv g${i % 4} ${r.img ? 'has-img' : ''}`}>
                {r.img && <Image className="reel-img" src={`/reels/${r.img}`} alt={`${r.name} — ${r.kind}`} fill sizes="220px" />}
                <span className="play" aria-hidden="true"><Icon n="play" s={22} /></span>
                <span className="reel-t"><b>{r.name}</b><small>{r.kind}</small></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Want results" hl="like these?" ctx="portfolio page" />
    </>
  );
}
