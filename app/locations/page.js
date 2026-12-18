import Link from 'next/link';
import { LOCATIONS } from '@/lib/content';
import { Icon } from '@/components/ui';
import { PageHero, Cta } from '@/components/Blocks';

export const metadata = { title: 'Locations We Serve', description: 'Frionexar Digital is based in Karachi and delivers websites, apps and marketing for clients across Pakistan, the UAE, Saudi Arabia, the UK and the USA.', alternates: { canonical: '/locations' } };

export default function Locations() {
  return (
    <>
      <PageHero crumbs={[['Locations', '/locations']]} eyebrow="Based in Karachi · working worldwide" title="Where we" hl="work" lead="Our team is in Karachi. Our clients are across Pakistan, the Gulf, Europe and North America." />
      <section className="s tight"><div className="wrap svc-grid">
        {LOCATIONS.map((l) => <Link key={l.slug} href={`/locations/${l.slug}`} className="svc rv"><span className="ic"><Icon n="globe" /></span><h3>{l.name}</h3><p>{l.note}</p><span className="more">Learn more <Icon n="ur" s={16} /></span></Link>)}
      </div></section>
      <Cta ctx="locations page" />
    </>
  );
}
