'use client';
import { useState } from 'react';
export default function WaTool() {
  const [num, setNum] = useState('');
  const [msg, setMsg] = useState('Hi! I want to know more about your services.');
  const [copied, setCopied] = useState(false);
  let n = num.replace(/\D/g, '');
  if (n.startsWith('0')) n = '92' + n.slice(1);
  const link = n.length >= 10 ? `https://wa.me/${n}${msg ? `?text=${encodeURIComponent(msg)}` : ''}` : '';
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <div className="card form">
      <label>WhatsApp number<input value={num} onChange={(e) => setNum(e.target.value)} placeholder="0337 1234567 or 923371234567" inputMode="tel" /></label>
      <label>Pre-filled message (optional)<textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={500} /></label>
      <div className="out">{link || <span className="muted">Enter a number to generate your link…</span>}</div>
      <div className="row">
        <button className="btn" type="button" onClick={copy} disabled={!link}>{copied ? 'Copied ✓' : 'Copy link'}</button>
        {link && <a className="btn line" href={link} target="_blank" rel="noopener noreferrer">Test link</a>}
      </div>
    </div>
  );
}
