'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { SERVICES } from '@/lib/services';
import { track } from './Analytics';

export default function ContactForm({ preset = '' }) {
  const [st, setSt] = useState({ s: 'idle', m: '' });
  const path = usePathname();
  async function submit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    setSt({ s: 'sending', m: '' });
    try {
      const data = Object.fromEntries(new FormData(f));
      data.page = path;
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong. Please message us on WhatsApp.');
      track('generate_lead', { service: data.service, page_path: path });
      f.reset();
      setSt({ s: 'ok', m: 'Thank you! Your enquiry reached us. We will reply on WhatsApp or email shortly.' });
    } catch (err) { setSt({ s: 'err', m: err.message }); }
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="two">
        <label>Your name<input name="name" required maxLength={80} autoComplete="name" /></label>
        <label>Business name<input name="business" maxLength={100} autoComplete="organization" /></label>
      </div>
      <div className="two">
        <label>Phone / WhatsApp<input name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="03xx xxxxxxx" /></label>
        <label>Email<input name="email" type="email" maxLength={120} autoComplete="email" /></label>
      </div>
      <div className="two">
        <label>Service you need
          <select name="service" defaultValue={preset || 'Not sure yet'}>{SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Not sure yet</option></select>
        </label>
        <label>Monthly budget
          <select name="budget" defaultValue="Not sure"><option>Under Rs 50,000</option><option>Rs 50,000 – 150,000</option><option>Rs 150,000 – 500,000</option><option>Above Rs 500,000</option><option>Not sure</option></select>
        </label>
      </div>
      <label>Tell us about your project<textarea name="message" rows={4} maxLength={1500} placeholder="What do you sell, and what do you want to achieve?" /></label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn" type="submit" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Sending…' : 'Send my enquiry'}</button>
      {st.m && <p className={st.s === 'ok' ? 'msg ok' : 'msg err'} role="status">{st.m}</p>}
    </form>
  );
}
