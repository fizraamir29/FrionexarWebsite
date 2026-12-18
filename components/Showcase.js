'use client';
// Centre-focused portfolio carousel (FutureDesks style): middle card big, sides faded,
// arrows on the edges, dots + caption below. Drag / swipe works natively (scroll-snap).
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './ui';

export default function Showcase({ items }) {
  const r = useRef(null);
  const [i, setI] = useState(0);
  const go = (n) => {
    const el = r.current; const k = Math.max(0, Math.min(items.length - 1, n));
    const c = el.children[k]; if (!c) return;
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.clientWidth) / 2, behavior: 'smooth' });
  };
  useEffect(() => {
    const el = r.current;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0, d = Infinity;
        [...el.children].forEach((c, k) => { const m = c.offsetLeft + c.clientWidth / 2; if (Math.abs(m - mid) < d) { d = Math.abs(m - mid); best = k; } });
        setI(best);
      });
    };
    el.addEventListener('scroll', on, { passive: true });
    on();
    return () => { el.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  const p = items[i];
  return (
    <div className="show">
      <div className="show-track" ref={r} role="region" aria-label="Portfolio showcase" tabIndex={0}>
        {items.map((x, k) => (
          <Link key={x.slug} href={`/portfolio/${x.slug}`} className={`show-card ${k === i ? 'on' : ''}`} aria-label={`${x.name} — ${x.type}`}>
            <div className="bar" aria-hidden="true"><i /><i /><i /><span>{x.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')}</span></div>
            <Image src={`/work/${x.slug}.webp`} alt={`${x.name} website by Frionexar Digital`} width={800} height={500} sizes="(max-width: 700px) 82vw, 560px" priority={k < 2} />
            <span className="show-tag">{x.type}</span>
          </Link>
        ))}
      </div>
      <button className="circ show-prev" onClick={() => go(i - 1)} aria-label="Previous project"><Icon n="left" s={18} /></button>
      <button className="circ show-next" onClick={() => go(i + 1)} aria-label="Next project"><Icon n="arrow" s={18} /></button>
      <div className="dots" aria-hidden="true">{items.map((x, k) => <i key={x.slug} className={k === i ? 'on' : ''} />)}</div>
      <p className="show-cap"><b>{p.name}</b> — {p.industry}, {p.country}. <a href={p.url} target="_blank" rel="noopener">Visit live site ↗</a></p>
    </div>
  );
}
