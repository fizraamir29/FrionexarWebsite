import nodemailer from 'nodemailer';
export const runtime = 'nodejs';

// Simple in-memory rate limit (per server instance) + honeypot + validation.
const hits = new Map();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const line = (s, n) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);
const bad = (error, status = 400) => Response.json({ error }, { status });

export async function POST(req) {
  const origin = req.headers.get('origin');
  try { if (origin && new URL(origin).host !== req.headers.get('host')) return bad('Forbidden.', 403); } catch { return bad('Forbidden.', 403); }
  if (!(req.headers.get('content-type') || '').includes('application/json') || Number(req.headers.get('content-length') || 0) > 10000) return bad('Invalid request.');

  const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return bad('Too many requests. Please try again in a few minutes or message us on WhatsApp.', 429);
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) hits.clear();

  let b;
  try { b = await req.json(); } catch { return bad('Invalid request.'); }
  if (b.company) return Response.json({ ok: true }); // honeypot: bots fill this hidden field

  const name = line(b.name, 80), phone = line(b.phone, 30), email = line(b.email, 120), service = line(b.service, 80);
  const business = line(b.business, 100), budget = line(b.budget, 40), page = line(b.page, 120);
  const message = String(b.message || '').trim().slice(0, 1500);
  if (!name || phone.replace(/\D/g, '').length < 7) return bad('Please enter your name and a valid phone number.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Please enter a valid email.');

  const { SMTP_USER, SMTP_PASS, LEAD_TO, SHEET_WEBHOOK_URL } = process.env;
  const when = new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' });

  // Optional: log every lead to Google Sheets (Apps Script web app URL). Never blocks the email.
  if (SHEET_WEBHOOK_URL) {
    await fetch(SHEET_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ when, name, phone, email, business, service, budget, page, message }), signal: AbortSignal.timeout(4000) }).catch(() => {});
  }
  if (!SMTP_USER || !SMTP_PASS) return bad('Email is not set up yet. Please message us on WhatsApp.', 503);

  try {
    const t = nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } });
    const waLink = `https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '92')}`;
    await t.sendMail({
      from: `Frionexar Website <${SMTP_USER}>`, to: LEAD_TO || SMTP_USER, replyTo: email || undefined,
      subject: `🔥 New website lead: ${name} — ${service}`,
      html: `<h2>New enquiry from frionexar.com</h2>
<table cellpadding="6" style="font-family:Arial;font-size:14px">
<tr><td><b>Name</b></td><td>${esc(name)}</td></tr><tr><td><b>Business</b></td><td>${esc(business || '-')}</td></tr>
<tr><td><b>Phone</b></td><td>${esc(phone)} — <a href="${esc(waLink)}">Open WhatsApp</a></td></tr>
<tr><td><b>Email</b></td><td>${esc(email || '-')}</td></tr><tr><td><b>Service</b></td><td>${esc(service)}</td></tr>
<tr><td><b>Budget</b></td><td>${esc(budget || '-')}</td></tr><tr><td><b>Page</b></td><td>${esc(page || '-')}</td></tr>
<tr><td><b>Time</b></td><td>${esc(when)}</td></tr></table>
<p><b>Message:</b><br>${esc(message || '-').replace(/\n/g, '<br>')}</p>`,
    });
    if (email) {
      await t.sendMail({
        from: `Frionexar Digital <${SMTP_USER}>`, to: email, replyTo: LEAD_TO || SMTP_USER,
        subject: 'We received your enquiry — Frionexar Digital',
        html: `<p>Hi ${esc(name)},</p><p>Thank you for contacting Frionexar Digital about <b>${esc(service)}</b>. Our team will reach out on WhatsApp or email shortly.</p><p>Need a faster reply? Message us on WhatsApp: <a href="https://wa.me/923372517921">+92 337 2517921</a></p><p>— Team Frionexar Digital<br>frionexar.com</p>`,
      }).catch(() => {});
    }
    return Response.json({ ok: true });
  } catch (e) {
    console.error('Mail error', e);
    return bad('Could not send right now. Please message us on WhatsApp.', 500);
  }
}
