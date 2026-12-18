import './globals.css';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import { RevealAll } from '@/components/Interactive';
import { MobileBar, WaFloat, JsonLd } from '@/components/Blocks';
import { SITE } from '@/lib/data';
import { SERVICES } from '@/lib/services';

const display = localFont({ src: './fonts/anton.woff2', variable: '--f-display', display: 'swap', weight: '400', fallback: ['Impact', 'Arial Narrow', 'sans-serif'] });
const serif = localFont({ src: './fonts/serif-italic.woff2', variable: '--f-serif', display: 'swap', weight: '400', style: 'italic', fallback: ['Georgia', 'serif'] });
const body = localFont({ src: './fonts/figtree.woff2', variable: '--f-body', display: 'swap', weight: '300 900', fallback: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'] });

const title = 'Digital Marketing Agency in Karachi | Frionexar Digital';
const description = 'Karachi digital marketing & development agency: websites, Shopify, apps, SaaS, AI automation, SEO, Meta & Google Ads, reels and design. Free audit.';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: '%s | Frionexar' },
  description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: SITE.url, siteName: SITE.name, locale: 'en_PK', title, description },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  formatDetection: { telephone: false },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF8F5' };

const org = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE.url}/#org`,
  name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.tel,
  description, logo: `${SITE.url}/logo.png`, image: `${SITE.url}/opengraph-image.png`, foundingDate: SITE.founded, priceRange: '$$',
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
  areaServed: [{ '@type': 'City', name: 'Karachi' }, { '@type': 'Country', name: 'Pakistan' }, { '@type': 'Country', name: 'United Arab Emirates' }, { '@type': 'Country', name: 'Saudi Arabia' }, { '@type': 'Country', name: 'United Kingdom' }],
  sameAs: [SITE.ig, SITE.fb, SITE.li, SITE.tiktok].filter(Boolean),
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.tel, contactType: 'sales', areaServed: 'PK', availableLanguage: ['English', 'Urdu'] },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: `${SITE.url}/services/${s.slug}` } })) },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-PK" className={`${display.variable} ${body.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={org} />
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: SITE.url, publisher: { '@id': `${SITE.url}/#org` }, inLanguage: 'en-PK' }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="grid-bg" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WaFloat />
        <MobileBar />
        <RevealAll />
        <Analytics />
      </body>
    </html>
  );
}
