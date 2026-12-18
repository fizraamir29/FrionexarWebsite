import Link from 'next/link';
import Image from 'next/image';
import { SITE, HOME_FAQS, TEAM, WHAT_WE_DO, PROCESS, wa } from '@/lib/data';
import { visibleProjects, CASES, ADS_SUMMARY, SOCIAL_WORK, CLIENT_NAMES } from '@/lib/portfolio';
import { Icon, Wa } from '@/components/ui';
import { Counter, Carousel } from '@/components/Interactive';
import { JsonLd } from '@/components/Blocks';
import Showcase from '@/components/Showcase';

export const metadata = { alternates: { canonical: '/' } };

const words = (t, o = 0) => t.split(' ').map((w, i) => <span key={i} className="w" style={{ '--i': i + o }}>{w}&nbsp;</span>);
const CASE_IMG = { 'ecc-industrial-leads': 'ecc-controls-automation' };
const NOTES = ['From zero to a direct-order channel.', 'Admissions season, sorted.', 'B2B leads without trade shows.'];

export default function Home() {
  const work = visibleProjects();
  return (
    <>
      {/* ───────── HERO (centred) ───────── */}
      <section className="hero">
        <div className="wrap hero-c">
          <p className="pill"><span className="spark" aria-hidden="true">✦</span> Trusted by <b>16+ brands</b> in 6 countries</p>
          <h1 className="display hero-h">
            <span className="h-kicker">Digital marketing & development agency in Karachi</span>
            <span className="line">{words('We build &')} <span className="hl">{words('grow', 3)}</span></span>
            <span className="line">{words('brands that sell', 4)}</span>
          </h1>
          <p className="hero-sub">Websites, apps, SaaS & automation — plus the ads, SEO and reels that bring customers.</p>
          <div className="orb" aria-hidden="true">
            <span className="spark s1">✦</span>
            <div className="orb-circle" />
            <div className="frame f1"><div className="bar"><i /><i /><i /><span>hhenterprise.pk</span></div><Image src="/work/hh-enterprise.webp" alt="" width={800} height={500} priority sizes="(max-width: 700px) 70vw, 420px" /></div>
            <div className="frame f2"><div className="bar"><i /><i /><i /></div><Image src="/work/ecc-controls-automation.webp" alt="" width={800} height={500} priority sizes="(max-width: 700px) 46vw, 260px" /></div>
            <div className="frame f3"><div className="bar"><i /><i /><i /></div><Image src="/work/al-noor-power.webp" alt="" width={800} height={500} sizes="(max-width: 700px) 46vw, 260px" /></div>
            <div className="tagc t1"><b>Web & Apps</b><small>Development</small></div>
            <div className="tagc t2"><b>Ads & SEO</b><small>Marketing</small></div>
          </div>
          <div className="hero-cta">
            <a className="btn pillbtn" href={wa('home hero — free audit')} target="_blank" rel="noopener noreferrer">Book a free audit <span className="arr"><Icon n="arrow" s={18} /></span></a>
            <p className="note">Free 20-minute call on WhatsApp or Google Meet · no commitment</p>
          </div>
          <p className="brands-l">Brands that build & grow with Frionexar</p>
        </div>
        <div className="brands" aria-hidden="true">
          <div className="mq-in">{[...CLIENT_NAMES, ...CLIENT_NAMES].map((n, k) => <span key={k}>{n}</span>)}</div>
        </div>
      </section>

      {/* ───────── PROOF CARD (like the Instagram card) ───────── */}
      <section className="s pt0">
        <div className="wrap">
          <div className="proof rv">
            <div className="proof-l">
              <a className="ig-row" href={SITE.ig} target="_blank" rel="noopener noreferrer"><span className="ig-ic"><Icon n="ig" s={20} /></span><span><b>@frionexar.digital</b><small>Meta Ads · client results</small></span></a>
              <strong className="display proof-n"><Counter n={490} /><span className="hl">+</span></strong>
              <p className="proof-t">WhatsApp conversations for clients</p>
              <p className="proof-s">at an average of <em className="serif">{ADS_SUMMARY.avg} each</em> — across food, education, salons, fashion and industrial brands.</p>
              <a className="btn dark" href={SITE.ig} target="_blank" rel="noopener noreferrer"><Icon n="ig" s={18} /> Follow on Instagram</a>
            </div>
            <div className="proof-r">
              <p className="serif reels-l">our reels <span aria-hidden="true">⟶</span></p>
              <Carousel label="Client reels">
                {SOCIAL_WORK.map((r, k) => (
                  <a key={r.name + r.kind} href={SITE.ig} target="_blank" rel="noopener noreferrer" aria-label={`${r.name}: ${r.kind} — see more on our Instagram`} className={`reel g${k % 4} ${r.img ? 'has-img' : ''}`}>
                    {r.img && <Image className="reel-img" src={`/reels/${r.img}`} alt={`${r.name} — ${r.kind}`} fill sizes="200px" />}
                    <span className="play" aria-hidden="true"><Icon n="play" s={20} /></span>
                    <span className="reel-t"><b>{r.name}</b><small>{r.kind}</small></span>
                  </a>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── PORTFOLIO SHOWCASE ───────── */}
      <section className="s">
        <div className="wrap">
          <div className="head-row rv">
            <div><p className="eyebrow">Custom development</p><h2 className="display">Live, selling, <span className="hl">scaling</span></h2></div>
            <p className="head-note">Drag, swipe or use the arrows — every one is a website we’ve shipped and that’s live right now.</p>
          </div>
        </div>
        <Showcase items={work} />
        <div className="center mt"><Link className="btn line" href="/portfolio">Explore the full portfolio <Icon n="arrow" s={18} /></Link></div>
      </section>

      {/* ───────── SEE HOW WE WORK ───────── */}
      <section className="s">
        <div className="wrap center">
          <p className="eyebrow rv">Watch first</p>
          <h2 className="display rv">See how we <span className="hl">work</span></h2>
          <div className="howbox rv">
            <div className="bar" aria-hidden="true"><i /><i /><i /><span>frionexar.com — process</span></div>
            <div className="how-in">
              {PROCESS.map(([t, d], k) => (
                <div key={t} className="how-step"><span className="how-n display">0{k + 1}</span><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
            <span className="spark how-s" aria-hidden="true">✦</span>
          </div>
        </div>
      </section>

      {/* ───────── CASE STUDIES — the road ───────── */}
      <section className="s white">
        <div className="wrap">
          <div className="head-row rv">
            <div><p className="eyebrow">Case studies</p><h2 className="display"><span className="hl">3 brands.</span> 3 wins.<br />One road.</h2></div>
            <div className="big-mini"><strong className="display">{ADS_SUMMARY.avg}</strong><span>average cost per<br />WhatsApp conversation</span></div>
          </div>
          <div className="road">
            <svg className="road-svg" viewBox="0 0 120 1200" preserveAspectRatio="none" aria-hidden="true">
              <path d="M60 0 C 10 150, 110 250, 60 400 S 10 650, 60 800 S 110 1050, 60 1200" fill="none" stroke="#1C0A12" strokeWidth="46" strokeLinecap="round" />
              <path d="M60 0 C 10 150, 110 250, 60 400 S 10 650, 60 800 S 110 1050, 60 1200" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="18 16" />
            </svg>
            {CASES.map((c, k) => (
              <div key={c.slug} className={`road-row ${k % 2 ? 'rev' : ''}`}>
                <Link href={`/case-studies/${c.slug}`} className="rcard rv">
                  <div className="rcard-img">
                    {CASE_IMG[c.slug] ? <Image src={`/work/${CASE_IMG[c.slug]}.webp`} alt={`${c.client} project`} width={800} height={500} sizes="360px" /> : <div className={`rcard-art g${k}`}><span className="display">{c.client}</span><small>{c.industry}</small></div>}
                  </div>
                  <div className="rcard-meta"><span>Case 0{k + 1}</span><span className="tag">{c.industry}</span></div>
                  <strong className="display rcard-m">{c.metric}</strong>
                  <p className="rcard-l">{c.metricLabel}</p>
                  <p className="muted small">{c.client}</p>
                  <span className="more">Read the story <Icon n="ur" s={16} /></span>
                </Link>
                <span className="road-n display" aria-hidden="true">{k + 1}</span>
                <p className="serif road-q rv">{NOTES[k]}</p>
              </div>
            ))}
          </div>
          <div className="center"><Link className="btn pillbtn" href="/case-studies">More case studies <span className="arr"><Icon n="arrow" s={18} /></span></Link></div>
        </div>
      </section>

      {/* ───────── WHAT WE DO ───────── */}
      <section className="s">
        <div className="wrap">
          <div className="rv"><p className="eyebrow">What we do</p><h2 className="display">Everything you need to <span className="hl">launch & grow.</span></h2><p className="lead sm">One in-house team for development, design, marketing and automation.</p></div>
          <div className="wwd">
            {WHAT_WE_DO.map((x, k) => (
              <Link key={x.title} href={x.href} className="wwd-t rv" style={{ '--d': `${k * 60}ms` }}>
                <span className="ic"><Icon n={x.icon} /></span><h3 className="display">{x.title}</h3><p>{x.text}</p>
              </Link>
            ))}
          </div>
          <div className="center mt"><Link className="btn line" href="/services">All 18 services <Icon n="arrow" s={18} /></Link></div>
        </div>
      </section>

      {/* ───────── TEAM (hanging badges) ───────── */}
      <section className="s">
        <div className="wrap">
          <div className="head-row rv">
            <div><p className="eyebrow">The team</p><h2 className="display">Meet the people<br /><span className="serif low">behind the work.</span></h2></div>
            <p className="head-note">{TEAM.length} teams, one roof. Hover a badge to flip it.</p>
          </div>
        </div>
        <div className="badges">
          <div className="lanyard" aria-hidden="true" />
          {TEAM.map((t, k) => (
            <div key={t.name} className="badge-w" style={{ '--r': `${(k % 2 ? 1 : -1) * (2 + (k % 3))}deg` }} tabIndex={0}>
              <span className="clip" aria-hidden="true" />
              <div className="badge-in">
                <div className="bface bfront"><span className="bt">FRIONEXAR · {t.role.toUpperCase()}</span><span className="av display">{t.name.split(' ').map((x) => x[0]).join('').slice(0, 2)}</span><b>{t.name}</b><small>{t.role}</small></div>
                <div className="bface bback"><span className="bt">SINCE {t.since}</span><p>{t.bio}</p><small>Karachi, Pakistan</small></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── WORK BEHIND THE WONDERS (gallery) ───────── */}
      <section className="s pt0">
        <div className="wrap">
          <div className="head-row rv"><h3 className="serif gal-h">Work behind the wonders</h3><p className="head-note">Real projects — Karachi, Dubai, Jeddah, London and beyond.</p></div>
          <div className="gal">
            {work.slice(0, 8).map((p, k) => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className={`gal-i rv ${k % 3 === 0 ? 'tall' : ''}`} style={{ '--d': `${(k % 4) * 60}ms` }}>
                <Image src={`/work/${p.slug}.webp`} alt={`${p.name} — ${p.industry}`} width={800} height={500} sizes="(max-width: 700px) 50vw, 300px" />
                <span className="gal-c">{p.name}</span>
              </Link>
            ))}
          </div>
          <div className="center mt"><Link className="btn line" href="/portfolio">See all projects <Icon n="arrow" s={18} /></Link></div>
        </div>
      </section>

      {/* ───────── RESULTS (instead of video testimonials) ───────── */}
      <section className="s">
        <div className="wrap">
          <div className="head-row rv">
            <div><p className="eyebrow">Client results</p><h2 className="display">Don’t take our word.<br /><span className="hl">See the numbers.</span></h2></div>
            <p className="head-note">Rounded from Meta Ads Manager and shared with client permission.</p>
          </div>
          <div className="vt">
            {[...CASES.map((c) => ({ t: c.metric, l: c.metricLabel, n: c.client, i: c.industry, h: `/case-studies/${c.slug}` })), { t: '6', l: 'countries with live client websites', n: 'Frionexar portfolio', i: 'PK · UAE · KSA · UK · USA · GR', h: '/portfolio' }].map((x, k) => (
              <Link key={x.n} href={x.h} className={`vt-c rv g${k}`} style={{ '--d': `${k * 70}ms` }}>
                <span className="vt-top">Result 0{k + 1}</span>
                <strong className="display">{x.t}</strong>
                <span className="vt-l">{x.l}</span>
                <span className="vt-n"><b>{x.n}</b><small>{x.i}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FAQ + BOOKING CARD ───────── */}
      <section className="s">
        <div className="wrap faqbook">
          <div>
            <p className="eyebrow">Answered</p>
            <h2 className="display">Questions, <span className="hl">answered</span></h2>
            <div className="faq">
              {HOME_FAQS.map(([q, a], k) => <details key={q} open={k === 0}><summary>{q}<span className="pm" aria-hidden="true" /></summary><p>{a}</p></details>)}
            </div>
            <p className="muted small">Still curious? <a className="u" href={wa('FAQ question')} target="_blank" rel="noopener noreferrer">WhatsApp us</a> or mail <a className="u" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <aside className="book rv">
            <span className="book-pill">Free · 20 min · WhatsApp or Meet</span>
            <h2 className="display">Book your free audit</h2>
            <ul>
              <li><Icon n="check" s={18} /><span><b>Talk to the founders</b><small>Straight answers from the people who do the work.</small></span></li>
              <li><Icon n="check" s={18} /><span><b>Honest audit</b><small>Website, social pages and ads — what to fix first.</small></span></li>
              <li><Icon n="check" s={18} /><span><b>Fixed quote in 24 hours</b><small>Clear scope, timeline and price. No surprises.</small></span></li>
            </ul>
            <a className="btn pillbtn full" href={wa('book a free audit')} target="_blank" rel="noopener noreferrer"><Wa s={20} /> Pick a time on WhatsApp <span className="arr"><Icon n="arrow" s={18} /></span></a>
          </aside>
        </div>
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
      </section>
    </>
  );
}
