'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Icon } from './ui';

// Animated number that counts up once when visible.
export function Counter({ n, prefix = '', suffix = '' }) {
  const r = useRef(null);
  const [v, setV] = useState(n);
  useEffect(() => {
    const el = r.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1200); setV(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return <span ref={r}>{prefix}{v}{suffix}</span>;
}

// Horizontal scroll-snap carousel with arrows and a 01 / 08 counter. Drag/swipe works natively.
export function Carousel({ children, label }) {
  const r = useRef(null);
  const [i, setI] = useState(1);
  const total = Array.isArray(children) ? children.length : 1;
  const pad = (x) => String(x).padStart(2, '0');
  const go = (d) => { const el = r.current; const c = el.firstElementChild; if (!c) return; el.scrollBy({ left: d * (c.getBoundingClientRect().width + 20), behavior: 'smooth' }); };
  useEffect(() => {
    const el = r.current;
    const on = () => { const c = el.firstElementChild; if (!c) return; setI(Math.min(total, Math.round(el.scrollLeft / (c.getBoundingClientRect().width + 20)) + 1)); };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, [total]);
  return (
    <div className="car">
      <div className="car-track" ref={r} role="region" aria-label={label} tabIndex={0}>{children}</div>
      <div className="car-ctl">
        <span className="car-n">{pad(i)} / {pad(total)}</span>
        <span className="muted hide-m">Drag, swipe or use the arrows</span>
        <div className="row">
          <button className="circ" onClick={() => go(-1)} aria-label="Previous"><Icon n="left" s={18} /></button>
          <button className="circ" onClick={() => go(1)} aria-label="Next"><Icon n="arrow" s={18} /></button>
        </div>
      </div>
    </div>
  );
}

// Adds .in to every .rv element when it scrolls into view (one observer for the whole page).
export function RevealAll() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll('.rv:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((xs) => xs.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}
