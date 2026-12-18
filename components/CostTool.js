'use client';
import { useState } from 'react';
import { wa } from '@/lib/data';
// Indicative PKR ranges. Edit freely.
const TYPES = { 'Business website': [60000, 150000], 'E-commerce store': [120000, 350000], 'Booking website': [150000, 400000], 'Custom web app / SaaS': [400000, 1500000] };
const FEATURES = { 'Blog': [15000, 30000], 'Multi-language': [30000, 70000], 'Online payments': [25000, 60000], 'Booking / calendar': [40000, 100000], 'AI chatbot': [40000, 120000], 'Content writing': [20000, 60000], 'Product photography': [25000, 80000] };
const fmt = (x) => 'Rs ' + (Math.round(x / 1000) * 1000).toLocaleString('en-PK');
export default function CostTool() {
  const [type, setType] = useState('Business website');
  const [pages, setPages] = useState(6);
  const [f, setF] = useState([]);
  let [lo, hi] = TYPES[type];
  const extra = Math.max(0, pages - 6);
  lo += extra * 6000; hi += extra * 12000;
  f.forEach((k) => { lo += FEATURES[k][0]; hi += FEATURES[k][1]; });
  const toggle = (k) => setF(f.includes(k) ? f.filter((x) => x !== k) : [...f, k]);
  const summary = `${type}, ~${pages} pages${f.length ? `, ${f.join(', ')}` : ''}. Estimate ${fmt(lo)}–${fmt(hi)}`;
  return (
    <div className="card form">
      <label>Website type<select value={type} onChange={(e) => setType(e.target.value)}>{Object.keys(TYPES).map((k) => <option key={k}>{k}</option>)}</select></label>
      <label>Number of pages: <b>{pages}</b><input type="range" min="1" max="40" value={pages} onChange={(e) => setPages(+e.target.value)} /></label>
      <fieldset><legend>Features</legend><div className="chips">{Object.keys(FEATURES).map((k) => <button type="button" key={k} className={`tag btn-tag ${f.includes(k) ? 'on' : ''}`} aria-pressed={f.includes(k)} onClick={() => toggle(k)}>{k}</button>)}</div></fieldset>
      <div className="out big"><span className="muted small">Estimated range</span><strong className="display">{fmt(lo)} – {fmt(hi)}</strong></div>
      <a className="btn wa-btn" href={wa(`Website cost calculator: ${summary}`)} target="_blank" rel="noopener noreferrer">Get an exact quote on WhatsApp</a>
    </div>
  );
}
