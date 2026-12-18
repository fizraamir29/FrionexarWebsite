'use client';
// Loads tracking only when IDs are set in Vercel env vars, after the page is interactive.
// Also tracks every WhatsApp, call, email, social and form action as GA4 + Meta events.
import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;

export function track(name, params = {}) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
    if (window.gtag) window.gtag('event', name, params);
    if (window.fbq) {
      if (name === 'generate_lead') window.fbq('track', 'Lead', params);
      else if (name === 'whatsapp_click' || name === 'call_click' || name === 'email_click') window.fbq('track', 'Contact', params);
    }
  } catch {}
}

function classify(a) {
  const h = a.getAttribute('href') || '';
  if (h.includes('wa.me') || h.includes('whatsapp')) return 'whatsapp_click';
  if (h.startsWith('tel:')) return 'call_click';
  if (h.startsWith('mailto:')) return 'email_click';
  if (/instagram|facebook|linkedin|tiktok/.test(h)) return 'social_click';
  if (a.target === '_blank') return 'outbound_click';
  return null;
}

export default function Analytics() {
  const path = usePathname();
  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest && e.target.closest('a');
      if (!a) return;
      const ev = classify(a);
      if (ev) track(ev, { page_path: location.pathname, link_url: a.href, link_text: (a.textContent || '').trim().slice(0, 60) });
    };
    document.addEventListener('click', on, { capture: true });
    return () => document.removeEventListener('click', on, { capture: true });
  }, []);
  useEffect(() => { if (window.fbq) window.fbq('track', 'PageView'); }, [path]);

  return (
    <>
      {GTM && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>}
      {GA && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');`}</Script>
      </>}
      {PIXEL && <Script id="pixel" strategy="lazyOnload">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>}
      {CLARITY && <Script id="clarity" strategy="lazyOnload">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY}");`}</Script>}
    </>
  );
}
