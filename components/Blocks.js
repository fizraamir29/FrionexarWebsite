import Link from 'next/link';
import { SITE, PROCESS, wa } from '@/lib/data';
import { SERVICES, GROUPS } from '@/lib/services';
import { project } from '@/lib/portfolio';
import { Icon, Wa } from './ui';
import { WorkCardClient as WorkCard } from './WorkCardClient';
export { WorkCard };

export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;

export function Crumbs({ items }) {
  const all = [['Home', '/'], ...items];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${href === '/' ? '' : href}` })) }} />
      <nav className="crumb" aria-label="Breadcrumb">
        {all.map(([n, h], i) => (
          <span key={h}>{i < all.length - 1 ? <><Link href={h}>{n}</Link> / </> : <span aria-current="page">{n}</span>}</span>
        ))}
      </nav>
    </>
  );
}

export function PageHero({ eyebrow, title, hl, lead, crumbs, children }) {
  return (
    <section className="ph">
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        {eyebrow && <p className="pill"><span className="spark" aria-hidden="true">✦</span> {eyebrow}</p>}
        <h1 className="display">{title}{hl && <> <span className="hl">{hl}</span></>}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, hl, lead, center }) {
  return (
    <div className={`sec-h rv ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display">{title}{hl && <> <span className="hl">{hl}</span></>}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function Faq({ items, title = 'Questions,', hl = 'answered' }) {
  return (
    <section className="s band">
      <div className="wrap faq-wrap">
        <div><SecHead eyebrow="FAQ" title={title} hl={hl} />
          <a className="btn line" href={wa('FAQ question')} target="_blank" rel="noopener noreferrer"><Wa s={18} /> Ask on WhatsApp</a></div>
        <div className="faq rv">
          {items.map(([q, a]) => (
            <details key={q}><summary>{q}<span className="pm" aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
    </section>
  );
}

export function Cta({ title = 'Ready to grow', hl = 'your business?', lead = 'Get a free audit of your website, social pages and ads. We reply on WhatsApp within the hour during working hours.', ctx = 'free audit' }) {
  return (
    <section className="s">
      <div className="wrap">
        <div className="cta rv">
          <div>
            <h2 className="display">{title} <span className="hl-w">{hl}</span></h2>
            <p>{lead}</p>
          </div>
          <div className="row">
            <a className="btn white" href={wa(ctx)} target="_blank" rel="noopener noreferrer"><Wa s={20} /> WhatsApp us</a>
            <Link className="btn ghost" href="/contact">Send an enquiry <Icon n="arrow" s={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="s">
      <div className="wrap">
        <SecHead eyebrow="Process" title="How we" hl="work" lead="A simple, transparent process from first message to measurable growth." />
        <ol className="steps">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="rv" style={{ '--d': `${i * 80}ms` }}><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServiceCards({ items = SERVICES }) {
  return (
    <div className="svc-grid">
      {items.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="svc rv" style={{ '--d': `${(i % 4) * 60}ms` }}>
          <span className="ic"><Icon n={s.icon} /></span>
          <h3>{s.title}</h3>
          <p>{s.short}</p>
          <span className="more">Learn more <Icon n="ur" s={16} /></span>
        </Link>
      ))}
    </div>
  );
}

export function Pillars() {
  return (
    <div className="pillars">
      {GROUPS.map((g, i) => (
        <div key={g.key} className="flip rv" style={{ '--d': `${i * 80}ms` }} tabIndex={0}>
          <div className="flip-in">
            <div className="face front">
              <span className="num">0{i + 1}</span>
              <h3 className="display">{g.title}</h3>
              <p>{g.blurb}</p>
              <span className="muted small">Hover to see services ↻</span>
            </div>
            <div className="face back">
              <h3>{g.title}</h3>
              <ul>{SERVICES.filter((s) => s.group === g.key).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorkList({ slugs }) {
  const items = (slugs || []).map(project).filter(Boolean);
  if (!items.length) return null;
  return <div className="work-grid">{items.map((p) => <WorkCard key={p.slug} p={p} />)}</div>;
}

export function CaseCard({ c, i = 0 }) {
  return (
    <Link href={`/case-studies/${c.slug}`} className="case rv" style={{ '--d': `${i * 80}ms` }}>
      <span className="case-n">Case 0{i + 1} · {c.industry}</span>
      <strong className="case-m">{c.metric}</strong>
      <span className="muted">{c.metricLabel}</span>
      <h3>{c.headline}</h3>
      <p>{c.client}</p>
      <span className="more">Read case study <Icon n="ur" s={16} /></span>
    </Link>
  );
}

export function Marquee({ items, reverse }) {
  const row = [...items, ...items];
  return (
    <div className={`mq ${reverse ? 'rev' : ''}`} aria-hidden="true">
      <div className="mq-in">{row.map((t, i) => <span key={i}>{t}<em>✦</em></span>)}</div>
    </div>
  );
}

export function MobileBar() {
  return (
    <div className="mbar">
      <a href={wa('mobile bar')} target="_blank" rel="noopener noreferrer" className="wa"><Wa s={20} /> WhatsApp</a>
      <a href={`tel:${SITE.tel}`}><Icon n="call" s={18} /> Call</a>
      <Link href="/contact"><Icon n="send" s={18} /> Quote</Link>
    </div>
  );
}

export function WaFloat() {
  return (
    <a className="wa-float" href={wa('floating button')} target="_blank" rel="noopener noreferrer" aria-label="Chat with Frionexar on WhatsApp"><Wa s={30} /></a>
  );
}
