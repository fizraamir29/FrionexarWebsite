import { SITE, SOCIALS, wa } from '@/lib/data';
import { Icon, Wa } from '@/components/ui';
import { PageHero } from '@/components/Blocks';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us — Free Audit & Quote',
  description: 'Contact Frionexar Digital in Karachi on WhatsApp (+92 337 2517921), email or the enquiry form. Free audit of your website, social pages and ads.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[['Contact', '/contact']]} eyebrow="Reply within the hour on WhatsApp" title="Let’s talk about" hl="your growth" lead="Tell us what you need. You get a free audit or a fixed written quote — no pressure, no commitment." />
      <section className="s tight" id="book">
        <div className="wrap contact">
          <div className="card rv"><h2 className="h3">Send an enquiry</h2><ContactForm /></div>
          <div className="contact-side rv">
            <a className="ci" href={wa('contact page')} target="_blank" rel="noopener noreferrer"><span className="ic wa"><Wa s={22} /></span><span><b>WhatsApp (fastest)</b><small>{SITE.phone}</small></span></a>
            <a className="ci" href={`tel:${SITE.tel}`}><span className="ic"><Icon n="call" /></span><span><b>Call us</b><small>{SITE.phone}</small></span></a>
            <a className="ci" href={`mailto:${SITE.email}`}><span className="ic"><Icon n="mail" /></span><span><b>Email</b><small>{SITE.email}</small></span></a>
            <div className="ci"><span className="ic"><Icon n="pin" /></span><span><b>Location</b><small>Karachi, Sindh, Pakistan — meetings by appointment</small></span></div>
            <div className="soc big">{SOCIALS.map((s) => <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon n={s.key} s={20} /></a>)}</div>
          </div>
        </div>
      </section>
    </>
  );
}
