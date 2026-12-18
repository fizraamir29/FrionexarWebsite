// ============================================================
// Frionexar Digital — single source of truth for site content.
// Edit text here; every page, sitemap and schema updates itself.
// ============================================================
export const SITE = {
  name: 'Frionexar Digital',
  legal: 'Frionexar Digital',
  tagline: 'Digital Marketing, Development & Automation Agency in Karachi',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.frionexar.com').replace(/\/$/, ''),
  phone: '+92 337 2517921',
  tel: '+923372517921',
  wa: '923372517921',
  email: 'info@frionexar.com',
  city: 'Karachi',
  region: 'Sindh',
  country: 'PK',
  founded: '2020',
  ig: 'https://www.instagram.com/frionexar.digital/',
  fb: 'https://www.facebook.com/profile.php?id=61596301979695',
  li: 'https://www.linkedin.com/company/frionexar-software-agency/',
  tiktok: '', // add your TikTok URL when the account is live
};

export const SOCIALS = [
  { key: 'ig', label: 'Instagram', href: SITE.ig },
  { key: 'fb', label: 'Facebook', href: SITE.fb },
  { key: 'li', label: 'LinkedIn', href: SITE.li },
  ...(SITE.tiktok ? [{ key: 'tt', label: 'TikTok', href: SITE.tiktok }] : []),
];

// WhatsApp link with a pre-filled message, so every chat shows it came from the website.
export const wa = (context = '') =>
  `https://wa.me/${SITE.wa}?text=${encodeURIComponent(
    `Hi Frionexar! I found you on your website (frionexar.com)${context ? ` — ${context}` : ''}. I'd like to discuss my project.`
  )}`;

// Honest, verifiable numbers only. Update as you grow.
export const STATS = [
  { n: 16, suffix: '+', label: 'Live websites delivered' },
  { n: 32, suffix: '', label: 'Meta ad campaigns run' },
  { n: 6, suffix: '', label: 'Countries served' },
  { n: 11, prefix: 'Rs ', suffix: '', label: 'Best cost per WhatsApp lead' },
];

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/case-studies', label: 'Results' },
  { href: '/packages', label: 'Packages' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export const PROCESS = [
  ['Free audit', 'We review your website, social pages and ads, and tell you exactly what is holding you back.'],
  ['Clear plan & quote', 'You get a written plan with scope, timeline and a fixed quote. No surprises later.'],
  ['Design, build & launch', 'We design, develop, shoot and publish. You approve every step before it goes live.'],
  ['Track & grow', 'Analytics, monthly reports and continuous improvement, so results keep compounding.'],
];

export const HOME_FAQS = [
  ['Where is Frionexar Digital based?', 'We are a Karachi-based agency. We work with businesses across Karachi (DHA, Clifton, Gulshan-e-Iqbal, Johar, PECHS, North Nazimabad, SITE, Korangi) and with clients across Pakistan, the UAE, Saudi Arabia and the UK remotely.'],
  ['Do you only do marketing, or development too?', 'Both. We build websites (custom, Shopify, WordPress), mobile apps, SaaS products and automation systems, and we market them with SEO, Meta Ads, Google Ads and social media. One team, one point of contact.'],
  ['How much does a website cost in Pakistan?', 'It depends on pages, features and platform. A business website, a Shopify store and a custom web app are priced very differently. Message us with what you need and we send a fixed quote within 24 hours.'],
  ['How long until I see results from SEO?', 'Technical fixes and Google Business Profile updates can show movement within weeks. Ranking for competitive Karachi keywords usually takes 3 to 6 months of consistent work.'],
  ['Will I own my website and its code?', 'Yes. You own the domain, the content and the code. We hand over all access when the project is complete.'],
  ['Can I hire you for a single service?', 'Yes. Packages are the easiest start, but you can hire us for one service, like only Meta Ads or only a Shopify store.'],
];

export const MARKETING_PLANS = [
  { name: 'Basic', tag: 'Start strong', items: ['Social media management (monthly)', 'Content plan & captions', '3 reels (shoot + edit)', '5 posts + 2 banners', '1 week ads management'] },
  { name: 'Standard', tag: 'Most popular', popular: true, items: ['Social media management (monthly)', 'Content plan & captions', '5 reels (shoot + edit)', '10 posts', '2 weeks ads management', 'Monthly performance report'] },
  { name: 'Premium', tag: 'Full growth', items: ['Website + domain & hosting (1 year)', '6 reels (shoot + edit)', 'TikTok & LinkedIn setup + management', 'Social media management', '10 posts + 2 banners', '20 days ads management', 'Monthly performance report'] },
];

export const DEV_PACKAGES = [
  { name: 'Business Website', tag: 'For service businesses', items: ['5–8 pages, mobile-first', 'WordPress or custom Next.js', 'On-page SEO + Google Search Console', 'WhatsApp & contact form leads', 'Speed & security setup'] },
  { name: 'E-commerce Store', tag: 'Sell online', popular: true, items: ['Shopify or WooCommerce', 'Product, cart & checkout setup', 'COD, bank & card payment options', 'Courier & order workflow', 'Meta Pixel + GA4 tracking'] },
  { name: 'Custom App / SaaS', tag: 'Build a product', items: ['Discovery & UI/UX in Figma', 'Web app or Android/iOS app', 'Admin dashboard', 'Payments, auth & APIs', 'Launch + 3 months support'] },
  { name: 'Automation System', tag: 'Save hours daily', items: ['WhatsApp chatbot & auto-replies', 'Lead capture to Google Sheets/CRM', 'Order & booking automation', 'AI assistant on your website', 'Training for your team'] },
];

// Team badges (no photos — initials only). Edit names/roles freely.
export const TEAM = [
  { name: 'Fizra Amir', role: 'Founder', since: '2020', bio: 'Leads strategy, clients and growth.' },
  { name: 'Hina Fatima', role: 'Co-Founder', since: '2020', bio: 'Full-stack developer behind our builds.' },
  { name: 'Web Team', role: 'Developers', since: '2020', bio: 'Next.js, WordPress, Shopify and apps.' },
  { name: 'Design Team', role: 'UI/UX & Graphics', since: '2020', bio: 'Brand, posts, ads and interfaces.' },
  { name: 'Video Team', role: 'Reels & Editing', since: '2020', bio: 'Concepts, shoots and edits in Karachi.' },
  { name: 'Growth Team', role: 'Ads & SEO', since: '2020', bio: 'Meta Ads, Google Ads and rankings.' },
];

// The 5 "What we do" tiles on the homepage.
export const WHAT_WE_DO = [
  { icon: 'code', title: 'Website Development', text: 'Custom, WordPress & Shopify sites that load fast and rank.', href: '/services/website-development' },
  { icon: 'phone', title: 'Apps & SaaS', text: 'Android, iOS and web apps, from MVP to scale.', href: '/services/mobile-app-development' },
  { icon: 'megaphone', title: 'Ads & Content', text: 'Meta & Google Ads, reels and design that sell.', href: '/services/meta-ads' },
  { icon: 'search', title: 'SEO & Google Maps', text: 'Rank in Karachi on Google search and Maps.', href: '/services/seo-services' },
  { icon: 'bot', title: 'AI & Automation', text: 'WhatsApp bots, AI chat and workflows that save hours.', href: '/services/ai-chatbot-development' },
];
