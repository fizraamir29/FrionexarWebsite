import Link from 'next/link';
import { SITE, SOCIALS, wa } from '@/lib/data';
import { SERVICES } from '@/lib/services';
import { INDUSTRIES, LOCATIONS } from '@/lib/content';
import { Icon, Wa } from './ui';

export default function Footer() {
    return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-l">
            <h2 className="ft-h">Have an idea? <span className="serif">Let’s build it.</span></h2>
            <a href={`mailto:${SITE.email}`}><Icon n="mail" s={16} /> {SITE.email}</a>
            <a href={wa('footer')} target="_blank" rel="noopener noreferrer"><Wa s={16} /> WhatsApp · {SITE.phone}</a>
            <a href={`tel:${SITE.tel}`}><Icon n="call" s={16} /> Call · {SITE.phone}</a>
            <div className="soc">{SOCIALS.map((s) => <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon n={s.key} s={18} /></a>)}</div>
          </div>
          <div><h3>Explore</h3>
            <Link href="/portfolio">Portfolio</Link><Link href="/case-studies">Case studies</Link><Link href="/services">Services</Link><Link href="/packages">Packages</Link>
            <Link href="/blog">Blog</Link><Link href="/tools">Free tools</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
          </div>
          <div><h3>Services</h3>{SERVICES.filter((s, i) => i % 2 === 0 || i < 4).slice(0, 10).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div>
          <div><h3>Industries</h3>{INDUSTRIES.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`}>{i.title}</Link>)}
            <h3 className="mt">We serve</h3>{LOCATIONS.map((l) => <Link key={l.slug} href={`/locations/${l.slug}`}>{l.name}</Link>)}</div>
          <div><h3>Legal</h3><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/refund">Refund policy</Link>
            <h3 className="mt">Office</h3><span>Karachi, Sindh, Pakistan</span></div>
        </div>
        <p className="ft-word display" aria-hidden="true">FRIONEXAR</p>
        <div className="ft-bot"><span>© 2020 {SITE.name}. All rights reserved.</span><span>Built in Karachi with ♥</span></div>
      </div>
    </footer>
  );
}
