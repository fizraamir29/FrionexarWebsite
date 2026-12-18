import Link from 'next/link';
import { SITE, STATS } from '@/lib/data';
import { GROUPS } from '@/lib/services';
import { Icon } from '@/components/ui';
import { Counter } from '@/components/Interactive';
import { PageHero, SecHead, Process, Cta } from '@/components/Blocks';

export const metadata = {
  title: 'About Us: Karachi Marketing & Dev Agency',
  description: 'Frionexar Digital is a Karachi-based agency, building websites since 2020, that builds websites, apps and automation, and grows them with SEO, ads and content.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <PageHero crumbs={[['About', '/about']]} eyebrow={`Building since ${SITE.founded} · Karachi, Pakistan`} title="One team for your whole" hl="digital growth"
        lead="Frionexar Digital started in 2020 as a freelance web studio, built on a simple observation: Karachi businesses were paying a developer, a designer, a video team and an ads freelancer separately, and none of them owned the result. We bring all of it under one roof, with one goal — more customers for you." />
      <section className="s tight"><div className="wrap stats">
        {STATS.map((s) => <div key={s.label} className="stat rv"><strong className="display"><Counter n={s.n} prefix={s.prefix} suffix={s.suffix} /></strong><span>{s.label}</span></div>)}
      </div></section>
      <section className="s">
        <div className="wrap detail">
          <div className="prose rv">
            <h2 className="display sm">What we <span className="hl">believe</span></h2>
            <p>A beautiful website that nobody finds is a cost, not an asset. Ads that bring chats but no sales are a cost too. We measure ourselves on enquiries and revenue, and we build the tracking to prove it.</p>
            <p>We are developers, designers, video creators and marketers working together. That means your website is built with SEO in mind, your ads point to pages that convert, and your reels match your brand.</p>
            <p>We have delivered work for clients in Pakistan, the UAE, Saudi Arabia, the UK, Greece, Egypt and the USA, and we are proud to be based in Karachi.</p>
          </div>
          <aside className="side rv">
            <h3>Our four teams</h3>
            <ul className="link-list">{GROUPS.map((g) => <li key={g.key}><Link href={`/services#${g.key}`}>{g.title} <Icon n="ur" s={16} /></Link></li>)}</ul>
          </aside>
        </div>
      </section>
      <Process />
      <Cta />
    </>
  );
}
