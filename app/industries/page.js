import Link from 'next/link';
import { INDUSTRIES } from '@/lib/content';
import { Icon } from '@/components/ui';
import { PageHero, Cta } from '@/components/Blocks';

export const metadata = { title: 'Industries We Serve', description: 'Digital marketing, websites and automation for restaurants, fashion brands, schools, industrial companies, salons and real estate in Karachi and Pakistan.', alternates: { canonical: '/industries' } };

export default function Industries() {
  return (
    <>
      <PageHero crumbs={[['Industries', '/industries']]} eyebrow="Industry playbooks" title="Growth built for" hl="your industry" lead="Every industry buys differently. These are the playbooks we use for the businesses we know best." />
      <section className="s tight"><div className="wrap svc-grid">
        {INDUSTRIES.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`} className="svc rv"><h3>{i.title}</h3><p>{i.intro.slice(0, 140)}…</p><span className="more">See playbook <Icon n="ur" s={16} /></span></Link>)}
      </div></section>
      <Cta ctx="industries page" />
    </>
  );
}
