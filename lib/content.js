// Industries, locations and blog posts. Each item becomes its own SEO page.
export const INDUSTRIES = [
  { slug: 'restaurants-food', title: 'Restaurants & Food Brands', h1: 'Digital Marketing for Restaurants in Karachi',
    intro: 'Food is decided on the phone screen. We help restaurants, cafés, cloud kitchens and home-food brands get direct WhatsApp orders with mouth-watering reels, Meta Ads targeted around your delivery area, Google Maps optimisation and simple online menus, so you rely less on delivery-app commissions.',
    points: ['Click-to-WhatsApp order campaigns', 'Food reels and menu shoots', 'Google Maps & review strategy', 'Online menu / ordering website'], services: ['meta-ads', 'video-production', 'seo-services', 'website-development'], cases: ['taste-on-foods-meta-ads'] },
  { slug: 'fashion-clothing', title: 'Fashion & Clothing Brands', h1: 'Shopify & Marketing for Clothing Brands in Pakistan',
    intro: 'Pakistani fashion brands win online with beautiful stores, fast COD checkout and creatives that feel like the brand. We build Shopify and WooCommerce stores, shoot lookbook reels, and run purchase-optimised Meta Ads with proper Pixel and Conversions API tracking.',
    points: ['Shopify / WooCommerce stores', 'Lookbook reels and product shoots', 'Purchase-optimised Meta Ads', 'Abandoned-cart WhatsApp follow-ups'], services: ['shopify-development', 'meta-ads', 'video-production', 'ecommerce-development'], work: ['syedas-fashion'] },
  { slug: 'education', title: 'Schools, Academies & Tutors', h1: 'Admissions Marketing for Schools & Academies in Karachi',
    intro: 'Admissions season is short. We help schools, academies and tuition centres fill seats with area-targeted Meta campaigns, parent-friendly creatives, fast WhatsApp replies and a website that answers fee, timing and syllabus questions upfront.',
    points: ['Area-targeted admission campaigns', 'Parent enquiry WhatsApp flows', 'School / academy websites', 'Google Maps listing optimisation'], services: ['meta-ads', 'whatsapp-automation', 'website-development', 'seo-services'], cases: ['dv-tutions-lead-generation'] },
  { slug: 'industrial-engineering', title: 'Industrial & Engineering Companies', h1: 'Websites & Lead Generation for Industrial Companies in Pakistan',
    intro: 'Factory owners and engineers research suppliers on Google and LinkedIn before they ever call. We build credible corporate websites for automation, electrical, generator and engineering companies, and generate B2B enquiries with SEO, LinkedIn and targeted ads.',
    points: ['Corporate websites that build trust', 'Service & product catalogue pages', 'B2B Meta and LinkedIn campaigns', 'SEO for industrial keywords'], services: ['website-development', 'seo-services', 'meta-ads', 'business-automation'], work: ['krc-total-solutions', 'ecc-controls-automation', 'al-noor-power', 'hh-enterprise'], cases: ['ecc-industrial-leads'] },
  { slug: 'salons-beauty', title: 'Salons, Spas & Beauty', h1: 'Marketing for Salons & Beauty Brands in Karachi',
    intro: 'Salons, parlours and makeup studios grow through bookings and before-and-after proof. We create booking-focused campaigns, transformation reels, WhatsApp appointment flows and booking websites that make it easy to say yes.',
    points: ['Booking-focused Meta Ads', 'Before/after reels', 'WhatsApp appointment automation', 'Booking & gift card websites'], services: ['meta-ads', 'video-production', 'whatsapp-automation', 'website-development'], work: ['sensory-sentiments'] },
  { slug: 'real-estate', title: 'Real Estate & Builders', h1: 'Real Estate Marketing in Karachi',
    intro: 'Property buyers need trust before they visit. We create project landing pages, walkthrough videos and lead campaigns that collect qualified buyer details, and set up instant WhatsApp follow-ups so your sales team calls while interest is high.',
    points: ['Project landing pages', 'Lead form campaigns with qualifying questions', 'Walkthrough and drone video', 'CRM and WhatsApp follow-up'], services: ['meta-ads', 'website-development', 'video-production', 'business-automation'] },
];

export const LOCATIONS = [
  { slug: 'lahore', name: 'Lahore', country: 'Pakistan', intro: 'We work with Lahore businesses remotely from Karachi, with video calls, shared dashboards and WhatsApp updates. Lahore clients hire us for websites, Shopify stores, SEO and Meta Ads, with the same pricing and support as Karachi.', note: 'Same time zone, same language, Urdu or English meetings.' },
  { slug: 'islamabad', name: 'Islamabad & Rawalpindi', country: 'Pakistan', intro: 'From consultancies to startups in Islamabad and Rawalpindi, we deliver websites, SaaS MVPs, SEO and lead generation remotely, with weekly progress calls and a dedicated project manager.', note: 'Remote delivery with weekly video check-ins.' },
  { slug: 'uae', name: 'UAE (Dubai & Abu Dhabi)', country: 'United Arab Emirates', intro: 'UAE businesses get Karachi pricing with agency-level quality. We have built booking websites for Dubai service companies and understand Gulf customers, Arabic-ready layouts and the UAE’s competitive Google results.', note: 'Only one hour behind Dubai, so working hours overlap fully.' },
  { slug: 'saudi-arabia', name: 'Saudi Arabia', country: 'Saudi Arabia', intro: 'We build bilingual-ready corporate websites and run lead generation for Saudi companies in logistics, contracting and services, including clients in Jeddah.', note: 'Two hours behind KSA, with flexible meeting times.' },
  { slug: 'uk', name: 'United Kingdom', country: 'United Kingdom', intro: 'UK studios, consultancies and small businesses outsource websites, design and marketing to us for high quality at offshore rates. We have delivered UK business websites with booking and portfolio features.', note: 'Morning UK hours overlap with our afternoon.' },
  { slug: 'usa', name: 'United States', country: 'United States', intro: 'US agencies and small businesses work with us as a white-label or direct development partner for websites, apps and SaaS products, with async updates and clear documentation.', note: 'Async updates plus scheduled calls in US mornings.' },
];

// Blog posts. body: array of blocks — ['h2', text] | ['p', text] | ['ul', [items]]
export const POSTS = [
  {
    slug: 'website-cost-in-pakistan', title: 'How Much Does a Website Cost in Pakistan? (2027 Guide)', date: '2026-12-18',
    excerpt: 'What actually changes the price of a website in Pakistan, what you should pay for, and how to avoid paying twice.',
    body: [
      ['p', 'Ask ten developers in Karachi for a website quote and you will get ten very different numbers. That is not because someone is cheating you. It is because “a website” can mean a one-page profile or a full online store with payments, stock and courier integration. Here is what really drives the cost.'],
      ['h2', '1. Type of website'],
      ['ul', ['Company profile / business website: a few pages explaining services, with contact and WhatsApp.', 'E-commerce store: products, cart, checkout, payments and order management.', 'Booking website: availability, calendars and confirmations.', 'Custom web app or SaaS: user accounts, dashboards and business logic.']],
      ['h2', '2. Platform'],
      ['p', 'WordPress is flexible and easy to edit. Shopify is the fastest way to start selling, with a monthly fee. A custom Next.js site is the fastest and most secure, and costs more to build but less to keep safe. The right choice depends on who will update the site and how it will make money.'],
      ['h2', '3. Content and design'],
      ['p', 'Template designs are cheaper; custom designs that match your brand cost more but convert better. Writing the content, product photography and video also add to cost, and they matter more than most people expect.'],
      ['h2', '4. What you should never skip'],
      ['ul', ['Mobile speed (most Pakistani visitors are on mobile data).', 'Basic SEO: titles, descriptions, sitemap and Google Search Console.', 'Lead capture: WhatsApp button, click-to-call and a form that actually reaches your email.', 'Tracking: Google Analytics and Meta Pixel, so you know what works.', 'Ownership: the domain and hosting should be in your name.']],
      ['h2', 'How to get an accurate quote'],
      ['p', 'Write down the pages you need, the features (payments, booking, blog), and two or three websites you like. With that, any good agency can give you a fixed quote. Message us on WhatsApp with this list and we will send a written quote within 24 hours.'],
    ],
  },
  {
    slug: 'facebook-ads-budget-pakistan', title: 'Facebook Ads Budget in Pakistan: How Much Should You Spend?', date: '2026-12-18',
    excerpt: 'Real numbers from 32 campaigns we ran, and why cheap leads alone do not close sales.',
    body: [
      ['p', 'We have run 32 Meta campaigns for food brands, academies, salons, fashion labels and industrial companies. Our best campaign cost about Rs 11 per WhatsApp conversation; B2B and education campaigns cost more, roughly Rs 90 to Rs 130 per enquiry. So what budget should you start with?'],
      ['h2', 'Start with a test budget'],
      ['p', 'For most local businesses, Rs 1,000 to Rs 2,000 per day for 14 days gives Meta enough data to learn who responds. Spending less usually means the algorithm never leaves the learning phase.'],
      ['h2', 'Cheap leads are not the goal'],
      ['p', 'A campaign that gets 76 chats and zero sales is more expensive than one that gets 20 chats and 5 sales. The difference is usually not the ad, it is what happens after the click:'],
      ['ul', ['Reply within 5 minutes, not 5 hours.', 'Ask 2–3 qualifying questions (what they need, budget, when).', 'Share proof: past work, reviews and prices or price ranges.', 'Follow up after 1 day, 3 days and 7 days.', 'Track every lead in a simple sheet: new, qualified, quoted, won, lost.']],
      ['h2', 'Avoid discount-only offers'],
      ['p', 'Heavy discounts attract people who are only comparing prices. Offer value instead: a free audit, a free consultation, a bonus. You will get fewer, better leads.'],
      ['h2', 'Track properly'],
      ['p', 'Install the Meta Pixel and Conversions API on your website so Meta can optimise for real purchases or form submissions, not just messages. Without tracking, you are guessing.'],
    ],
  },
  {
    slug: 'google-business-profile-karachi', title: 'Google Business Profile: Rank on Google Maps in Karachi', date: '2026-12-18',
    excerpt: 'A practical checklist to get your business into the Google Maps “top 3” for local searches.',
    body: [
      ['p', 'When someone searches “near me” or “in Karachi”, Google shows three businesses on a map before any website. Getting into that map pack is often the fastest way for a local business to get calls from Google, and it is free.'],
      ['h2', 'The checklist'],
      ['ul', ['Choose the most accurate primary category (for example “Marketing agency”, not a loosely related one).', 'Use your real business name, with no keywords stuffed in.', 'Add your exact address, or hide it and set service areas if you work from home.', 'Set real opening hours rather than “open 24 hours”.', 'Add every service with a short description.', 'Upload real photos: office, team at work, products and projects.', 'Post weekly updates and offers.', 'Ask every happy customer for a review, and reply to every review.']],
      ['h2', 'Keep your details identical everywhere'],
      ['p', 'Your name, address and phone number should match exactly on your website, Facebook, Instagram, LinkedIn and directories. Inconsistent details confuse Google and cost you rankings.'],
      ['h2', 'Reviews are the ranking engine'],
      ['p', 'Send customers a direct review link on WhatsApp right after a successful job. Never buy reviews: Google detects patterns and can suspend your profile.'],
    ],
  },
];
export const post = (slug) => POSTS.find((p) => p.slug === slug);
