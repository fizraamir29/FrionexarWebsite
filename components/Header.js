'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { NAV, wa } from '@/lib/data';
import { Icon, Wa } from './ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  return (
    <header className="hd">
      <div className="wrap hd-in">
        <Link href="/" className="logo" aria-label="Frionexar Digital home">
          <Image src="/logo.png" alt="Frionexar Digital" width={156} height={48} priority />
        </Link>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={path.startsWith(n.href) ? 'on' : ''}>{n.label}</Link>
          ))}
          <Link href="/contact" className="nav-only-m">Contact</Link>
          <a className="btn sm wa-btn nav-only-m" href={wa('menu')} target="_blank" rel="noopener noreferrer"><Wa s={18} /> WhatsApp us</a>
        </nav>
        <div className="hd-cta">
          <Link href="/contact" className="lnk hide-m">Contact</Link>
          <a href={wa('header — book a call')} target="_blank" rel="noopener noreferrer" className="btn sm pillbtn">Book a call</a>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon n={open ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
