import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { LOCATIONS } from '@/lib/content';
import { SERVICES } from '@/lib/services';
import { visibleProjects } from '@/lib/portfolio';
import { Wa } from '@/components/ui';
import { PageHero, SecHead, ServiceCards, WorkList, Process, Cta, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return LOCATIONS.map((l) => ({ slug: l.slug })); }
const get = (s) => LOCATIONS.find((l) => l.slug === s);
const MAP = { 'Pakistan': 'Pakistan', 'United Arab Emirates': 'UAE', 'Saudi Arabia': 'Saudi Arabia', 'United Kingdom': 'UK', 'United States': 'USA' };

export async function generateMetadata({ params }) {
  const l = get((await params).slug);
  if (!l) return {};
  return { title: `Web & Marketing Agency for ${l.name}`, description: `${l.intro.slice(0, 150).replace(/\s\S*$/, '')}…`, alternates: { canonical: `/locations/${l.slug}` } };
}

export default async function Location({ params }) {
  const l = get((await params).slug);
  if (!l) notFound();
  const local = visibleProjects().filter((p) => p.country === MAP[l.country]).slice(0, 3).map((p) => p.slug);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: `Web development & digital marketing for ${l.name}`, provider: { '@id': `${SITE.url}/#org` }, areaServed: { '@type': 'Place', name: l.name }, url: `${SITE.url}/locations/${l.slug}` }} />
      <PageHero crumbs={[['Locations', '/locations'], [l.name, `/locations/${l.slug}`]]} eyebrow={`Serving ${l.name} from Karachi`} title="Web development & marketing for" hl={l.name} lead={l.intro}>
        <p className="note">{l.note}</p>
        <div className="row"><a className="btn" href={wa(`${l.name} enquiry`)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Start a conversation</a></div>
      </PageHero>
      {local.length > 0 && <section className="s"><div className="wrap"><SecHead eyebrow="Local work" title={`Projects in`} hl={MAP[l.country]} /><WorkList slugs={local} /></div></section>}
      <section className="s tint"><div className="wrap"><SecHead eyebrow="Services" title="What we deliver" hl="remotely" /><ServiceCards items={SERVICES.filter((s) => ['website-development', 'shopify-development', 'custom-web-development', 'mobile-app-development', 'seo-services', 'meta-ads'].includes(s.slug))} /></div></section>
      <Process />
      <Cta ctx={`${l.name} location page`} />
    </>
  );
}
