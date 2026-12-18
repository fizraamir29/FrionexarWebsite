// Portfolio: each project gets its own page at /portfolio/[slug].
// img lives in /public/work/<slug>.webp (800x500). Set show:false to hide a project.
export const CATEGORIES = ['All', 'Corporate', 'E-commerce', 'Booking', 'Agency & SaaS', 'Industrial'];

export const PROJECTS = [
  { slug: 'krc-total-solutions', name: 'KRC Total Solutions', url: 'https://krctotalsolutions.com/', country: 'Pakistan', industry: 'Industrial Automation & Engineering', cat: ['Corporate', 'Industrial'], type: 'Corporate Website',
    summary: 'A corporate website for a Pakistani engineering firm offering PLC/SCADA systems, BMS, custom PCB and firmware design, HVAC and IT infrastructure.',
    built: ['Service architecture for 6+ engineering divisions', 'Bold hero with capability highlights', 'Portfolio and careers sections', 'Lead-focused contact flow'], services: ['website-development', 'seo-services'] },
  { slug: 'ecc-controls-automation', name: 'ECC Controls & Automation', url: 'https://ecccontrolsandautomation.com/', country: 'Pakistan', industry: 'Industrial Automation & IoT', cat: ['Corporate', 'Industrial'], type: 'WordPress Website',
    summary: 'A Karachi (SITE area) company delivering hardware integration, embedded systems, IoT and industrial automation. We built the website and ran Meta lead campaigns for the brand.',
    built: ['Industrial hero with motion graphics video', 'Service pages for automation, IoT and embedded', 'Speed optimisation', 'Meta Ads lead generation'], services: ['wordpress-development', 'meta-ads', 'business-automation'] },
  { slug: 'al-noor-power', name: 'Al Noor Power', url: 'https://alnoorpower.pk/', country: 'Pakistan', industry: 'Diesel Generators', cat: ['Corporate', 'Industrial'], type: 'WordPress Website',
    summary: 'A product and service website for a diesel generator supplier with Karachi and Lahore offices, covering 15 kVA to 1250 kVA units from leading brands.',
    built: ['Brand-led hero for multiple engine brands', 'Product catalogue structure', 'SEO-focused titles and descriptions', 'WhatsApp chat integration'], services: ['wordpress-development', 'seo-services'] },
  { slug: 'hh-enterprise', name: 'HH Enterprise', url: 'https://hhenterprise.pk/', country: 'Pakistan', industry: 'Generator Sales, Rental & Maintenance', cat: ['Corporate', 'Industrial'], type: 'Business Website',
    summary: 'A high-impact website for a diesel generator sale, rent and maintenance company, designed to generate quote requests.',
    built: ['Striking 3D product hero', 'Request-a-quote call to action', 'Service pages for sale, rent and maintenance', 'Social links and click-to-call'], services: ['website-development', 'graphic-design'] },
  { slug: 'aq-engineering-services', name: 'AQ Engineering Services', url: 'https://aqengineeringservices.com.pk/', country: 'Pakistan', industry: 'Electrical & Engineering Services', cat: ['Corporate', 'Industrial'], type: 'Business Website',
    summary: 'A website for a North Karachi engineering and electrical services team, showcasing their crew, testing equipment and services.',
    built: ['Team-first hero banner', 'Testing equipment showcase', 'Service menu and contact flow', 'WhatsApp support widget'], services: ['website-development'] },
  { slug: 'aims-associates', name: 'AIMS Associates', url: 'https://aimsassociates.com/', country: 'Pakistan', industry: 'Business Consulting & Financial Advisory', cat: ['Corporate'], type: 'Corporate Website',
    summary: 'A corporate website for a Karachi business consulting and financial advisory firm, with services, team, clients and testimonials.',
    built: ['Hero slider for advisory services', 'Team, clients and testimonials pages', 'Consultation booking CTA', 'SEO meta setup'], services: ['website-development', 'seo-services'] },
  { slug: 'wadi-al-janub', name: 'Wadi Al Janub', url: 'https://wjlc-sa.com/', country: 'Saudi Arabia', industry: 'Logistics & Contracting', cat: ['Corporate'], type: 'Corporate Website',
    summary: 'A corporate website for a Jeddah-based logistics and contracting company, built for B2B quote requests.',
    built: ['Bilingual-ready brand layout', 'Service menu with quote form', 'Contact details for KSA', 'Mobile-responsive build'], services: ['website-development'] },
  { slug: 'star-skyline-limousine', name: 'Star Skyline Limousine', url: 'https://starskylinelimousine.ae/', country: 'UAE', industry: 'Chauffeur & Limousine Service', cat: ['Booking'], type: 'Booking Website',
    summary: 'A premium chauffeur and limousine website in Dubai with an on-page fare and booking form for airport transfers and hourly hire.',
    built: ['Booking widget for transfers and hourly hire', 'Fleet, gallery and blog sections', 'Floating call, email and WhatsApp buttons', 'SEO for Dubai chauffeur keywords'], services: ['custom-web-development', 'seo-services'] },
  { slug: 'otoq-car-rental', name: 'otoQ Car Rental', url: 'https://www.otoq.rent/en/', country: 'Greece', industry: 'Car Rental', cat: ['Booking', 'E-commerce'], type: 'Booking Platform',
    summary: 'A car rental booking platform in Greece with pickup offices, date selection, multi-currency and multilingual support.',
    built: ['Reservation engine UI', 'Locations and vehicles pages', 'Multi-currency and language switch', 'Blog for SEO'], services: ['custom-web-development'] },
  { slug: 'sensory-sentiments', name: 'Sensory Sentiments', url: 'https://sensorysentiments.com/', country: 'USA', industry: 'Massage & Wellness Spa', cat: ['Booking', 'E-commerce'], type: 'Booking Website',
    summary: 'A luxury massage and wellness spa website with treatments, reservations, events and gift cards.',
    built: ['Immersive full-screen hero', 'Treatments and wellness journey pages', 'Reservations and gift cards', 'Event booking pages'], services: ['website-development', 'ecommerce-development'] },
  { slug: 'syedas-fashion', name: "Syeda's Fashion", url: 'https://syedasfashion.com/', country: 'Pakistan', industry: 'Women’s Fashion', cat: ['E-commerce'], type: 'E-commerce Store',
    summary: 'An online store for exclusive women’s fashion collections, with shop, cart and a clean editorial look.',
    built: ['Editorial hero for new collections', 'Shop, cart and search', 'Scrolling “Shop Now” marquee', 'Mobile-first product browsing'], services: ['ecommerce-development', 'shopify-development'] },
  { slug: 'rizigner', name: 'Rizigner', url: 'https://rizigner.co.uk/', country: 'UK', industry: 'Art & Design Studio', cat: ['Corporate'], type: 'Business Website',
    summary: 'A colourful website for a UK art and design studio, with portfolio, executions, video showcase and appointment booking.',
    built: ['Video showcase hero', 'Stats and social proof', 'Portfolio and executions pages', 'Book-an-appointment CTA'], services: ['website-development', 'ui-ux-design'] },
  { slug: 'metawebverse', name: 'MetaWebVerse', url: 'https://metawebverse.com/', country: 'USA', industry: 'Web Design & Marketing Agency', cat: ['Agency & SaaS'], type: 'Agency Website',
    summary: 'An agency website for a web design, development and marketing company, with packages, portfolio and live chat.',
    built: ['Device mockup hero', 'Packages and portfolio pages', 'Live chat and call CTAs', 'Dark, high-contrast brand style'], services: ['website-development', 'ui-ux-design'] },
  { slug: 'metaappverse', name: 'MetaAppVerse', url: 'https://metaappverse.com/', country: 'USA', industry: 'Mobile App Development', cat: ['Agency & SaaS'], type: 'Agency Website',
    summary: 'A website for a mobile app development company, with case studies, locations and review platform trust badges.',
    built: ['App-focused hero with phone mockups', 'Case studies and locations pages', 'Trust badges and reviews', 'Search and lead CTAs'], services: ['website-development', 'mobile-app-development'] },
  { slug: 'marketking', name: 'MarketKing', url: 'https://marketkingco.com/', country: 'Egypt', industry: 'Digital Marketing Agency', cat: ['Agency & SaaS'], type: 'Agency Website',
    summary: 'A video-led website for a digital marketing agency in Egypt, with services, blogs and quick call and email actions.',
    built: ['Full-screen video hero', 'Services and blog sections', 'Floating call and WhatsApp buttons', 'Get-a-quote funnel'], services: ['website-development'] },
  { slug: 'martek-agency', name: 'Martek Agency', url: 'https://martekagency.com/', country: 'USA', industry: 'Performance Marketing Agency', cat: ['Agency & SaaS'], type: 'Agency Website',
    summary: 'A minimal black-and-white website for a performance marketing, CRM automation and branding agency.',
    built: ['Typographic hero', 'Marketing assessment funnel', 'Services and resources pages', 'Consultation scheduling CTA'], services: ['website-development', 'ui-ux-design'] },
];

export const visibleProjects = () => PROJECTS.filter((p) => p.show !== false);
export const project = (slug) => PROJECTS.find((p) => p.slug === slug);

// Meta Ads results (rounded, shared with client permission). Shown as case studies.
export const CASES = [
  { slug: 'taste-on-foods-meta-ads', client: 'Taste On Foods', industry: 'Food & Restaurant', headline: '341 WhatsApp conversations at Rs 11 each',
    metric: 'Rs 11', metricLabel: 'per WhatsApp conversation', stats: [['341', 'WhatsApp conversations'], ['Rs 11', 'cost per conversation'], ['~Rs 3.9k', 'total ad spend']],
    challenge: 'A Karachi food brand wanted more direct orders without paying delivery-app commissions.',
    did: ['Click-to-WhatsApp campaign targeting nearby food lovers', 'Mouth-watering food creatives and short reels', 'Daily budget control with fast creative testing', 'Quick-reply menu and price list on WhatsApp'],
    result: 'Over 340 people started a WhatsApp chat with the brand for about Rs 3,900 in total ad spend, giving it a direct-order channel it owns.' },
  { slug: 'dv-tutions-lead-generation', client: 'DV Tutions & DV Academy', industry: 'Education & Tuition', headline: '119 student enquiries for a Karachi academy',
    metric: '119', metricLabel: 'student enquiries', stats: [['119', 'parent/student enquiries'], ['90k+', 'people reached'], ['~Rs 130', 'cost per enquiry']],
    challenge: 'An academy needed admissions enquiries from parents in specific Karachi areas before the new session.',
    did: ['Area-targeted campaigns around the academy', 'Admission-focused creatives with clear offers', 'Messaging campaigns to start parent conversations', 'Testing of separate academy and tuition campaigns'],
    result: 'The campaigns reached over 90,000 people and generated 119 enquiries, giving the admissions team a steady flow of parents to follow up.' },
  { slug: 'ecc-industrial-leads', client: 'ECC Controls & Automation', industry: 'Industrial B2B', headline: 'B2B automation leads at Rs 88 each',
    metric: 'Rs 88', metricLabel: 'per B2B enquiry', stats: [['36', 'B2B conversations'], ['Rs 88', 'cost per conversation'], ['~Rs 3.2k', 'total ad spend']],
    challenge: 'An industrial automation company in SITE, Karachi, needed decision-makers, not random clicks, to see its services.',
    did: ['New professional website to build trust', 'Targeting factory owners and engineers', 'Service-specific creatives (PLC, IoT, embedded)', 'Lead and awareness campaigns tested side by side'],
    result: 'The brand gained a modern website and a pipeline of B2B conversations at a cost far lower than trade shows or cold calls.' },
];

// Overall Meta Ads summary (client campaigns only, rounded).
export const ADS_SUMMARY = { campaigns: 32, conversations: '490+', spend: 'Rs 22k+', avg: 'Rs 46', industries: ['Food', 'Education', 'Salons & Beauty', 'Fashion', 'Real Estate', 'Industrial', 'Cleaning Services'] };

// Social media & reels work — anonymised on purpose (no client names, logos or links),
// so competitors can't find our clients. img lives in /public/reels/ (9:16).
export const SOCIAL_WORK = [
  { img: 'fashion-store.webp', name: 'Clothing store · Karachi', kind: 'In-store reel — shoot & edit' },
  { img: 'beauty-salon.webp', name: 'Beauty salon · Karachi', kind: 'Location reel — shoot & edit' },
  { img: 'industrial-brand.webp', name: 'Industrial automation brand', kind: 'B2B brand reel — motion & edit' },
  { img: 'fashion-campaign.webp', name: 'Fashion retail brand', kind: 'Ramadan offer reel — concept & edit' },
  { img: '', name: 'Fashion brand', kind: 'Instagram page management' },
  { img: '', name: 'B2B engineering brand', kind: 'Instagram page management' },
];

export const CLIENT_NAMES = ['KRC Total Solutions', 'ECC Controls & Automation', 'Al Noor Power', 'HH Enterprise', 'AQ Engineering', 'AIMS Associates', 'Wadi Al Janub', 'Star Skyline Limousine', 'otoQ', 'Sensory Sentiments', "Syeda's Fashion", 'Rizigner', 'Taste On Foods', 'DV Academy'];
