import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, wa } from '@/lib/data';
import { SERVICES, GROUPS, svc } from '@/lib/services';
import { INDUSTRIES } from '@/lib/content';
import { Icon, Wa } from '@/components/ui';
import { PageHero, SecHead, ServiceCards, Process, Faq, Cta, WorkList, JsonLd } from '@/components/Blocks';

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const s = svc((await params).slug);
  if (!s) return {};
  return { title: s.h1, description: `${s.short} ${s.intro[0]}`.slice(0, 152).replace(/\s\S*$/, '') + '…', alternates: { canonical: `/services/${s.slug}` }, openGraph: { title: `${s.h1} | Frionexar Digital`, url: `${SITE.url}/services/${s.slug}` } };
}

const AREAS = ['DHA', 'Clifton', 'Gulshan-e-Iqbal', 'Gulistan-e-Johar', 'PECHS', 'North Nazimabad', 'Bahadurabad', 'Saddar', 'SITE', 'Korangi', 'Shahrah-e-Faisal', 'Malir'];

export default async function ServicePage({ params }) {
  const s = svc((await params).slug);
  if (!s) notFound();
  const group = GROUPS.find((g) => g.key === s.group);
  const related = SERVICES.filter((x) => x.slug !== s.slug && x.group === s.group).slice(0, 3);
  const inds = INDUSTRIES.filter((i) => i.services.includes(s.slug));
  const faqs = [...s.faqs,
    ['Do you work with businesses outside Karachi?', 'Yes. We are based in Karachi and also work remotely with clients across Pakistan, the UAE, Saudi Arabia, the UK and the USA.'],
    [`How do I get a quote for ${s.title.toLowerCase()}?`, 'Message us on WhatsApp or fill in the enquiry form with what you need. We reply with questions or a fixed written quote, usually within 24 hours.']];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.h1, serviceType: s.title, description: s.intro[0], url: `${SITE.url}/services/${s.slug}`, provider: { '@id': `${SITE.url}/#org` }, areaServed: [{ '@type': 'City', name: 'Karachi' }, { '@type': 'Country', name: 'Pakistan' }] }} />
      <PageHero crumbs={[['Services', '/services'], [s.title, `/services/${s.slug}`]]} eyebrow={group.title} title={s.h1.replace(/ in (Karachi|Pakistan)$/, '')} hl={s.h1.match(/ in (Karachi|Pakistan)$/) ? `in ${s.h1.match(/(Karachi|Pakistan)$/)[0]}` : ''} lead={s.short}>
        <div className="row">
          <a className="btn" href={wa(`${s.title} page`)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Discuss on WhatsApp</a>
          <Link className="btn line" href="/contact">Get a free quote <Icon n="arrow" s={18} /></Link>
        </div>
      </PageHero>

      <section className="s">
        <div className="wrap detail">
          <div className="prose rv">
            <h2 className="display sm">Why it <span className="hl">matters</span></h2>
            {s.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <ul className="ticks">{s.benefits.map((b) => <li key={b}><Icon n="check" s={18} /> {b}</li>)}</ul>
          </div>
          <aside className="side rv">
            <h3>What you get</h3>
            <ol className="rows">{s.deliverables.map((d, i) => <li key={d}><span className="n">{String(i + 1).padStart(2, '0')}</span>{d}</li>)}</ol>
            <a className="btn wa-btn full" href={wa(`${s.title} — what you get`)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Get a quote on WhatsApp</a>
          </aside>
        </div>
      </section>

      {s.work.length > 0 && (
        <section className="s tint">
          <div className="wrap">
            <SecHead eyebrow="Recent work" title="Projects like" hl="this one" />
            <WorkList slugs={s.work} />
          </div>
        </section>
      )}

      <Process />

      <section className="s tint">
        <div className="wrap two-col">
          <div className="rv">
            <SecHead eyebrow="Local" title={`${s.title} across`} hl="Karachi" />
            <p className="lead">We meet clients across Karachi and deliver remotely everywhere else. Areas we regularly work with:</p>
            <div className="chips">{AREAS.map((a) => <span key={a} className="tag">{a}</span>)}</div>
          </div>
          {inds.length > 0 && (
            <div className="rv">
              <SecHead eyebrow="Industries" title="Built for" hl="your industry" />
              <ul className="link-list">{inds.map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}`}>{i.title} <Icon n="ur" s={16} /></Link></li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <Faq items={faqs} title={`${s.title}`} hl="FAQs" />

      <section className="s">
        <div className="wrap">
          <SecHead eyebrow="Related" title="Pairs well" hl="with" />
          <ServiceCards items={related} />
        </div>
      </section>
      <Cta ctx={`${s.title} page CTA`} />
    </>
  );
}
