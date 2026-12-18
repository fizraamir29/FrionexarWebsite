import Link from 'next/link';
import { Icon } from '@/components/ui';
import { PageHero, Cta } from '@/components/Blocks';

export const metadata = { title: 'Free Business Tools', description: 'Free tools by Frionexar Digital: create a WhatsApp click-to-chat link with a message, and estimate your website cost in Pakistan.', alternates: { canonical: '/tools' } };
const TOOLS = [
  { href: '/tools/whatsapp-link-generator', t: 'WhatsApp Link Generator', d: 'Create a wa.me click-to-chat link with a pre-filled message for your bio, ads or website.', i: 'chat' },
  { href: '/tools/website-cost-calculator', t: 'Website Cost Calculator', d: 'Estimate the cost range of your website or online store in Pakistan in under a minute.', i: 'code' },
];
export default function Tools() {
  return (
    <>
      <PageHero crumbs={[['Free tools', '/tools']]} eyebrow="Free · no sign-up" title="Free tools for" hl="growing businesses" lead="Simple tools we built for our clients, free for everyone." />
      <section className="s tight"><div className="wrap svc-grid">
        {TOOLS.map((x) => <Link key={x.href} href={x.href} className="svc rv"><span className="ic"><Icon n={x.i} /></span><h2 className="h3">{x.t}</h2><p>{x.d}</p><span className="more">Open tool <Icon n="ur" s={16} /></span></Link>)}
      </div></section>
      <Cta />
    </>
  );
}
