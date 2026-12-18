import { GROUPS, byGroup } from '@/lib/services';
import { PageHero, SecHead, ServiceCards, Process, Cta } from '@/components/Blocks';

export const metadata = {
  title: 'Services: Web, Apps, SEO & Ads in Karachi',
  description: 'Websites, Shopify, apps, SaaS, AI chatbots, WhatsApp automation, SEO, Meta & Google Ads, reels and design — 18 services from one Karachi team.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return (
    <>
      <PageHero crumbs={[['Services', '/services']]} eyebrow="18 services · 4 teams · 1 point of contact" title="Everything your business needs to" hl="launch & grow online"
        lead="From your first website to a full SaaS product, and from your first reel to a ranking on Google — choose one service or let us run your entire digital growth." />
      {GROUPS.map((g, i) => (
        <section key={g.key} className={`s ${i % 2 ? 'tint' : ''}`} id={g.key}>
          <div className="wrap">
            <SecHead eyebrow={`0${i + 1}`} title={g.title} lead={g.blurb} />
            <ServiceCards items={byGroup(g.key)} />
          </div>
        </section>
      ))}
      <Process />
      <Cta />
    </>
  );
}
