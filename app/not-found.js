import Link from 'next/link';
import { wa } from '@/lib/data';
import { Wa, Icon } from '@/components/ui';
export const metadata = { title: 'Page not found', robots: { index: false } };
export default function NotFound() {
  return (
    <section className="ph"><div className="wrap center">
      <p className="pill">Error 404</p>
      <h1 className="display">This page <span className="hl">moved.</span></h1>
      <p className="lead">The page you are looking for does not exist anymore. Try one of these:</p>
      <div className="row center-row">
        <Link className="btn" href="/">Home</Link><Link className="btn line" href="/services">Services</Link><Link className="btn line" href="/portfolio">Portfolio</Link>
        <a className="btn line" href={wa('404 page')} target="_blank" rel="noopener noreferrer"><Wa s={18} /> WhatsApp</a>
      </div>
    </div></section>
  );
}
