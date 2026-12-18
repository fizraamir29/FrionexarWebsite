import Link from 'next/link';
import { MARKETING_PLANS, DEV_PACKAGES, wa } from '@/lib/data';
import { Icon, Wa } from '@/components/ui';
import { PageHero, SecHead, Faq, Cta } from '@/components/Blocks';

export const metadata = {
  title: 'Packages: Social Media, Web & App Plans',
  description: 'Social media management plans and website, e-commerce, app and automation packages from Frionexar Digital, Karachi. Get a fixed quote within 24 hours.',
  alternates: { canonical: '/packages' },
};

function Plans({ items, ctx }) {
  return (
    <div className="plans">
      {items.map((p, i) => (
        <div key={p.name} className={`plan rv ${p.popular ? 'pop' : ''}`} style={{ '--d': `${i * 80}ms` }}>
          {p.popular && <span className="badge">Most popular</span>}
          <p className="eyebrow">{p.tag}</p>
          <h3 className="display">{p.name}</h3>
          <ul>{p.items.map((x) => <li key={x}><Icon n="check" s={18} /> {x}</li>)}</ul>
          <a className={`btn full ${p.popular ? '' : 'line'}`} href={wa(`${ctx}: ${p.name} package quote`)} target="_blank" rel="noopener noreferrer"><Wa s={18} /> Get a quote</a>
        </div>
      ))}
    </div>
  );
}

export default function Packages() {
  return (
    <>
      <PageHero crumbs={[['Packages', '/packages']]} eyebrow="Fixed quotes · no hidden costs" title="Pick your" hl="growth plan" lead="Every business is different, so we price after a short call. Choose a starting point and we send a fixed written quote within 24 hours." />
      <section className="s tight"><div className="wrap"><SecHead eyebrow="Marketing" title="Social media" hl="plans" lead="Monthly plans for content, reels and ads." /><Plans items={MARKETING_PLANS} ctx="Marketing" /></div></section>
      <section className="s tint"><div className="wrap"><SecHead eyebrow="Development" title="Website, app &" hl="automation packages" lead="One-time builds with handover, training and support." /><Plans items={DEV_PACKAGES} ctx="Development" /></div></section>
      <Faq items={[
        ['Why don’t you show fixed prices?', 'A 5-page website and a 50-product store need very different work. We quote after understanding your needs so you never pay for what you do not need.'],
        ['Is there a contract?', 'Yes, a simple written scope with deliverables, timeline and payment milestones.'],
        ['What are the payment terms?', 'Usually 50% to start and 50% on delivery for projects, and monthly in advance for marketing plans.'],
        ['Can I upgrade later?', 'Yes, you can move between plans or add services at any time.'],
      ]} />
      <Cta ctx="packages page" />
    </>
  );
}
