// Every service gets its own SEO page at /services/[slug].
// h1 = the main Karachi keyword for that page. Keep intros unique per service.
export const GROUPS = [
  { key: 'development', title: 'Development', blurb: 'Websites, stores, apps and SaaS products built fast and built to rank.' },
  { key: 'automation', title: 'Automation & AI', blurb: 'Chatbots and systems that reply, book and follow up while you sleep.' },
  { key: 'marketing', title: 'Marketing', blurb: 'SEO, ads and social media that bring real enquiries, not just likes.' },
  { key: 'creative', title: 'Creative', blurb: 'Reels, shoots and design that make people stop scrolling.' },
];

export const SERVICES = [
  // ---------------- DEVELOPMENT ----------------
  {
    slug: 'website-development', group: 'development', icon: 'code', title: 'Website Development',
    h1: 'Website Development Company in Karachi',
    short: 'Fast, mobile-first business websites that turn visitors into WhatsApp leads.',
    intro: [
      'Most business websites in Karachi look fine but bring zero enquiries. They load slowly on mobile data, have no clear call to action and are invisible on Google. We build websites the other way round: speed, SEO and lead capture first, then a design that makes your brand look like the market leader.',
      'Whether you need a 5-page company profile, a lead-generation site for your service business or a multi-language corporate website, we plan the structure around what your customers search for, write or polish the content, and connect every page to WhatsApp, calls and an email form you actually receive.',
    ],
    benefits: ['Loads in about a second on 4G', 'Built for Google from day one', 'Every enquiry lands on WhatsApp or email', 'Easy for your team to update'],
    deliverables: ['Sitemap & page structure planned around keywords', 'Custom design in your brand colours', 'Mobile, tablet and desktop responsive build', 'On-page SEO, schema and Google Search Console', 'WhatsApp, call and form tracking in GA4', 'Domain, hosting, SSL and handover training'],
    faqs: [
      ['Which platform will you use?', 'For most service businesses we recommend WordPress (easy to edit) or a custom Next.js site (fastest and most secure). We suggest the right one after understanding your goals.'],
      ['How long does a business website take?', 'A typical 5–8 page website takes 2–3 weeks from content approval to launch.'],
      ['Do you provide hosting and domain?', 'Yes. We can register the domain in your name and set up fast hosting with SSL, or work with your existing provider.'],
    ],
    work: ['krc-total-solutions', 'aims-associates', 'aq-engineering-services'],
  },
  {
    slug: 'shopify-development', group: 'development', icon: 'cart', title: 'Shopify Development',
    h1: 'Shopify Store Development in Pakistan',
    short: 'Shopify stores set up to sell: COD, couriers, pixels and fast checkout.',
    intro: [
      'Shopify is the quickest way for a Pakistani clothing, cosmetics or lifestyle brand to start selling online, but a theme alone does not sell. We set up the store the way local customers buy: cash on delivery, bank transfer and card options, courier integration, WhatsApp order confirmation and a checkout that does not scare people away.',
      'We design product pages that answer questions before they are asked, install Meta Pixel and Conversions API so your ads optimise for real purchases, and hand over a store your team can manage on day one.',
    ],
    benefits: ['Launch-ready in days, not months', 'COD & courier workflow built in', 'Pixel + GA4 tracking for profitable ads', 'Conversion-focused product pages'],
    deliverables: ['Theme customisation in your brand style', 'Product, collection and menu setup', 'Payment, COD and shipping rules', 'Courier and order notification setup', 'Meta Pixel, CAPI and GA4 e-commerce tracking', 'Store training and launch checklist'],
    faqs: [
      ['Can Shopify accept payments in Pakistan?', 'Yes, through COD, bank transfer and third-party gateways. We set up the options that suit your business and customers.'],
      ['Do you migrate existing stores?', 'Yes, we migrate products, customers and orders from WooCommerce, Daraz-style catalogues or spreadsheets.'],
      ['Will you run ads for the store too?', 'We can. Many clients take the Shopify build plus Meta Ads so the launch has traffic from day one.'],
    ],
    work: ['syedas-fashion', 'otoq-car-rental'],
  },
  {
    slug: 'wordpress-development', group: 'development', icon: 'layout', title: 'WordPress & WooCommerce',
    h1: 'WordPress Developer in Karachi',
    short: 'WordPress sites and WooCommerce stores you can edit yourself.',
    intro: [
      'WordPress powers a huge share of the web because it is flexible and easy to update. The problem is that many WordPress sites are slow, bloated with plugins and easy to hack. We build lean WordPress and WooCommerce sites with only the plugins you need, proper caching, security hardening and clean code.',
      'You get an admin panel your team can use to add pages, blogs and products without calling a developer, and a site that still scores well on Google PageSpeed.',
    ],
    benefits: ['Edit pages and products yourself', 'Lightweight, secure plugin stack', 'WooCommerce for full store control', 'SEO plugin configured properly'],
    deliverables: ['Custom theme or page-builder build', 'WooCommerce store setup (if needed)', 'Security hardening and backups', 'Caching and image optimisation', 'Yoast/RankMath SEO configuration', 'Admin training video'],
    faqs: [
      ['Can you fix my slow WordPress site?', 'Yes. We audit plugins, images, hosting and caching and usually cut load time dramatically.'],
      ['Is WordPress secure?', 'It is when it is maintained. We harden logins, limit plugins, enable backups and keep everything updated.'],
    ],
    work: ['al-noor-power', 'hh-enterprise', 'ecc-controls-automation'],
  },
  {
    slug: 'custom-web-development', group: 'development', icon: 'layers', title: 'Custom Web Apps',
    h1: 'Custom Web Application Development in Karachi',
    short: 'Portals, dashboards and booking systems built with React and Next.js.',
    intro: [
      'When off-the-shelf tools do not fit your workflow, a custom web application does. We build portals, dashboards, booking engines, inventory and CRM tools on modern stacks such as React, Next.js and Node.js, designed around how your team actually works.',
      'Every project starts with a discovery call and clickable Figma screens, so you see and approve the product before a single line of code is written.',
    ],
    benefits: ['Built exactly around your workflow', 'Modern, fast and secure stack', 'Scales as your business grows', 'You own the full source code'],
    deliverables: ['Discovery workshop and scope document', 'UI/UX design in Figma', 'Frontend and backend development', 'User roles, auth and admin panel', 'API and third-party integrations', 'Deployment, monitoring and support'],
    faqs: [
      ['What technologies do you use?', 'Mainly React, Next.js, Node.js and modern databases, chosen per project for speed and maintainability.'],
      ['Can you build a booking or rental system?', 'Yes. Booking flows, availability calendars and payment steps are common builds for us.'],
    ],
    work: ['star-skyline-limousine', 'otoq-car-rental'],
  },
  {
    slug: 'ecommerce-development', group: 'development', icon: 'bag', title: 'E-commerce Development',
    h1: 'E-commerce Website Development in Pakistan',
    short: 'Online stores that sell on mobile, with COD, couriers and tracking.',
    intro: [
      'Selling online in Pakistan has its own rules: most orders are on mobile, many customers prefer cash on delivery, and trust is everything. We build e-commerce websites on Shopify, WooCommerce or a custom stack that are designed around these realities.',
      'From product photography guidance to checkout optimisation and abandoned-cart WhatsApp reminders, we focus on the details that turn browsers into buyers.',
    ],
    benefits: ['Mobile-first shopping experience', 'Trust signals that reduce returns', 'WhatsApp order confirmation', 'Ready for Meta and Google Shopping ads'],
    deliverables: ['Platform recommendation and setup', 'Category and product structure', 'Checkout and payment configuration', 'Courier and stock workflow', 'E-commerce tracking and pixels', 'Launch marketing plan'],
    faqs: [
      ['Shopify or WooCommerce?', 'Shopify is faster to launch and easier to run; WooCommerce gives more control and no monthly app fees. We help you choose.'],
      ['Can you add WhatsApp ordering?', 'Yes, including order confirmation and status messages on WhatsApp.'],
    ],
    work: ['syedas-fashion', 'sensory-sentiments'],
  },
  {
    slug: 'mobile-app-development', group: 'development', icon: 'phone', title: 'Mobile App Development',
    h1: 'Mobile App Development Company in Karachi',
    short: 'Android and iOS apps for orders, bookings and customer accounts.',
    intro: [
      'A mobile app keeps your brand one tap away. We design and build Android and iOS apps for ordering, bookings, loyalty, delivery and internal operations, using cross-platform technology so you launch on both stores without paying twice.',
      'We handle the full journey: idea validation, UI/UX, development, admin dashboard, Play Store and App Store submission, and post-launch updates.',
    ],
    benefits: ['One codebase for Android & iOS', 'Admin panel to manage everything', 'Push notifications to bring users back', 'Store submission handled for you'],
    deliverables: ['App flow and UI/UX design', 'Cross-platform app development', 'Backend, APIs and admin dashboard', 'Payments, maps and notifications', 'Play Store & App Store publishing', '3 months post-launch support'],
    faqs: [
      ['How long does an app take?', 'A focused MVP usually takes 8–12 weeks depending on features.'],
      ['Do you build the admin panel too?', 'Yes, every app comes with a web dashboard to manage users, orders and content.'],
    ],
    work: ['metaappverse'],
  },
  {
    slug: 'saas-development', group: 'development', icon: 'cloud', title: 'SaaS Development',
    h1: 'SaaS Product Development in Pakistan',
    short: 'From idea to paying users: MVPs, subscriptions and dashboards.',
    intro: [
      'Turning an idea into a software product people pay for needs more than code. We help founders scope a lean MVP, design the user journey, and build multi-tenant SaaS platforms with subscriptions, roles, analytics and an admin back office.',
      'We ship in short milestones so you can demo to investors and early customers quickly, then iterate based on real usage.',
    ],
    benefits: ['Lean MVP to test the market fast', 'Subscription billing built in', 'Secure, scalable architecture', 'Founder-friendly milestones'],
    deliverables: ['Product scoping and roadmap', 'UX design and clickable prototype', 'Multi-tenant app development', 'Subscriptions and payments', 'Analytics and admin panel', 'Cloud deployment and monitoring'],
    faqs: [
      ['Can you sign an NDA?', 'Yes, we are happy to sign an NDA before discussing your product.'],
      ['Do you help after launch?', 'Yes, with maintenance, new features and growth marketing for the product.'],
    ],
    work: ['metawebverse'],
  },
  {
    slug: 'ui-ux-design', group: 'development', icon: 'pen', title: 'UI/UX Design',
    h1: 'UI/UX Design Agency in Karachi',
    short: 'Clickable Figma designs for websites, apps and dashboards.',
    intro: [
      'Good design is not decoration, it is how quickly a visitor understands what you sell and what to do next. We research your users, map the journey and design clean, modern interfaces in Figma for websites, mobile apps and SaaS dashboards.',
      'You get clickable prototypes to test before development, and a design system your developers can build from without guesswork.',
    ],
    benefits: ['See your product before it is built', 'Designs based on user behaviour', 'Consistent design system', 'Developer-ready handoff'],
    deliverables: ['User flows and wireframes', 'High-fidelity Figma screens', 'Clickable prototype', 'Design system and components', 'Mobile and desktop layouts', 'Developer handoff'],
    faqs: [['Can you redesign my existing website?', 'Yes. We audit what is not working and redesign for clarity, trust and conversions.']],
    work: ['martek-agency', 'rizigner'],
  },
  // ---------------- AUTOMATION ----------------
  {
    slug: 'ai-chatbot-development', group: 'automation', icon: 'bot', title: 'AI Chatbots',
    h1: 'AI Chatbot Development in Pakistan',
    short: 'AI assistants that answer customers 24/7 on your website and WhatsApp.',
    intro: [
      'Customers message at midnight asking “price kya hai?” and leave when nobody replies. An AI chatbot trained on your products, prices and FAQs answers instantly, in English or Roman Urdu, collects the lead and passes hot enquiries to your team.',
      'We build chatbots for websites, WhatsApp and Instagram DMs, connected to your Google Sheets or CRM so no lead is ever lost.',
    ],
    benefits: ['Instant replies, day and night', 'Understands English and Roman Urdu', 'Captures name, number and need', 'Hands hot leads to your team'],
    deliverables: ['Chatbot trained on your business info', 'Website chat widget', 'WhatsApp / Instagram integration', 'Lead capture to Sheets or CRM', 'Human handover rules', 'Monthly conversation review'],
    faqs: [['Will the bot give wrong answers?', 'We restrict it to your approved information and set clear handover rules for anything it does not know.']],
    work: [],
  },
  {
    slug: 'whatsapp-automation', group: 'automation', icon: 'chat', title: 'WhatsApp Automation',
    h1: 'WhatsApp Automation & Business API in Pakistan',
    short: 'Auto-replies, order confirmations, broadcasts and follow-ups on WhatsApp.',
    intro: [
      'In Pakistan, business happens on WhatsApp. We set up WhatsApp Business and the official API so your welcome messages, catalogues, order confirmations, delivery updates and follow-ups happen automatically.',
      'Combined with Meta Ads, this means every click-to-WhatsApp lead gets a fast, consistent reply and a qualifying question, which is the difference between a chat and a customer.',
    ],
    benefits: ['Every lead gets a reply in seconds', 'Qualifying questions built in', 'Order and delivery updates automated', 'Follow-ups that never get forgotten'],
    deliverables: ['WhatsApp Business / API setup', 'Welcome and away message flows', 'Quick replies and catalogue', 'Order confirmation automation', 'Broadcast and follow-up sequences', 'Lead logging to Google Sheets'],
    faqs: [['Is the WhatsApp API official?', 'Yes, we use Meta’s official WhatsApp Business Platform through approved providers.']],
    work: [],
  },
  {
    slug: 'business-automation', group: 'automation', icon: 'zap', title: 'Business Automation',
    h1: 'Business Process Automation in Karachi',
    short: 'Connect your forms, sheets, CRM and apps so work moves by itself.',
    intro: [
      'If your team copies data from WhatsApp to Excel, from Excel to invoices and from invoices to email, you are paying for hours that software can do in seconds. We map your daily processes and automate them with tools such as Make, Zapier, n8n and custom scripts.',
      'Typical wins: leads flowing automatically from ads to a CRM, invoices generated on order, reminders sent on time, and daily reports in your inbox.',
    ],
    benefits: ['Hours saved every week', 'Fewer human errors', 'Real-time reports', 'Works with tools you already use'],
    deliverables: ['Process mapping session', 'Automation workflows', 'CRM / Google Sheets integration', 'Email and WhatsApp notifications', 'Dashboard and reports', 'Documentation and training'],
    faqs: [['Do I need to change my software?', 'Usually not. We connect the tools you already use.']],
    work: ['ecc-controls-automation'],
  },
  // ---------------- MARKETING ----------------
  {
    slug: 'seo-services', group: 'marketing', icon: 'search', title: 'SEO Services',
    h1: 'SEO Services in Karachi',
    short: 'Rank on Google and Maps for the keywords your customers search.',
    intro: [
      'When someone in Karachi searches for your service, the businesses on the first page and in the Google Maps pack get the calls. Our SEO work covers all three pillars: technical SEO (speed, indexing, schema), on-page SEO (keywords, content, internal links) and off-page SEO (Google Business Profile, citations and genuine backlinks).',
      'We report what matters: rankings for your money keywords, calls and WhatsApp clicks from Google, and enquiries, not vanity traffic.',
    ],
    benefits: ['Local SEO for Karachi & Google Maps', 'Technical fixes that Google rewards', 'Content that answers real searches', 'Safe, white-hat backlinks only'],
    deliverables: ['Keyword research for your city and niche', 'Technical SEO audit and fixes', 'On-page optimisation and schema', 'Google Business Profile optimisation', 'Local citations and backlinks', 'Monthly ranking and leads report'],
    faqs: [
      ['How long does SEO take?', 'Local and long-tail keywords often move in 4–8 weeks; competitive Karachi keywords usually need 3–6 months.'],
      ['Do you guarantee number one ranking?', 'No honest agency can guarantee a position, because Google decides. We guarantee the work, the transparency and the reporting.'],
      ['Do you do Google Business Profile optimisation?', 'Yes, it is a core part of local SEO: categories, services, photos, posts and a review system.'],
    ],
    work: ['krc-total-solutions', 'star-skyline-limousine'],
  },
  {
    slug: 'meta-ads', group: 'marketing', icon: 'megaphone', title: 'Meta Ads (Facebook & Instagram)',
    h1: 'Facebook & Instagram Ads Agency in Karachi',
    short: 'Click-to-WhatsApp and lead campaigns that bring buyers, not just chats.',
    intro: [
      'We have run 32 Meta campaigns for food brands, academies, salons, fashion labels and industrial companies, with costs as low as Rs 11 per WhatsApp conversation. What we learned: cheap leads mean nothing unless they are qualified and followed up properly.',
      'So our campaigns include the full system: the right objective, strong creatives, qualifying questions, fast WhatsApp replies, Pixel and Conversions API tracking, and weekly optimisation based on sales, not likes.',
    ],
    benefits: ['Proven across 10+ industries', 'Qualified leads, not random chats', 'Pixel + CAPI tracking set up', 'Weekly optimisation and reports'],
    deliverables: ['Audience and offer strategy', 'Ad creatives and copy', 'Campaign, ad set and budget setup', 'Pixel, CAPI and event tracking', 'Lead qualification flow', 'Weekly reporting and scaling'],
    faqs: [
      ['What budget should I start with?', 'For most local businesses, Rs 1,000–2,000 per day for two weeks gives enough data to optimise. We advise based on your goal.'],
      ['Do you make the ad creatives?', 'Yes. Our team designs posts and shoots reels for your ads.'],
    ],
    work: [],
  },
  {
    slug: 'google-ads', group: 'marketing', icon: 'target', title: 'Google Ads',
    h1: 'Google Ads Agency in Karachi',
    short: 'Show up the moment customers search for your service.',
    intro: [
      'Google Ads put you at the top of search results when people are ready to buy. We build tightly themed search campaigns around high-intent Karachi keywords, write ads that stand out, and send traffic to landing pages built to convert.',
      'Conversion tracking for calls, WhatsApp clicks and forms is set up before we spend a rupee, so you know exactly what each lead costs.',
    ],
    benefits: ['Leads from people ready to buy', 'Only pay for clicks', 'Full call & WhatsApp tracking', 'Negative keywords to cut waste'],
    deliverables: ['Keyword and competitor research', 'Search campaign structure', 'Ad copy and extensions', 'Conversion tracking setup', 'Landing page recommendations', 'Weekly bid and budget optimisation'],
    faqs: [['Google Ads or Meta Ads?', 'Google captures existing demand; Meta creates demand. Many businesses use both, and we can run them together.']],
    work: [],
  },
  {
    slug: 'social-media-marketing', group: 'marketing', icon: 'hash', title: 'Social Media Marketing',
    h1: 'Social Media Marketing Agency in Karachi',
    short: 'Planning, posting, reels and growth for Instagram, Facebook, TikTok and LinkedIn.',
    intro: [
      'Posting randomly does not grow a brand. We plan a monthly content calendar around your offers and audience, produce the posts and reels, publish them at the right times and engage with your community.',
      'Every month you get a clear report: reach, followers, engagement and, most importantly, enquiries generated from social media.',
    ],
    benefits: ['A consistent, professional feed', 'Reels that reach new people', 'Profiles optimised to convert', 'Monthly reports you can understand'],
    deliverables: ['Monthly content calendar', 'Post and carousel design', 'Reels concept, shoot and edit', 'Captions and hashtags', 'Publishing and community management', 'Monthly performance report'],
    faqs: [['Which platforms do you manage?', 'Instagram, Facebook, TikTok and LinkedIn, depending on where your customers are.']],
    work: [],
  },
  // ---------------- CREATIVE ----------------
  {
    slug: 'video-production', group: 'creative', icon: 'play', title: 'Reels & Video Production',
    h1: 'Reels & Video Production in Karachi',
    short: 'Product, food and brand reels shot and edited for social media.',
    intro: [
      'Short-form video is the fastest way to reach new customers on Instagram, TikTok and Facebook. Our team plans the concept, writes the hook, shoots on location in Karachi and edits reels with captions, music and pacing built for each platform.',
      'We shoot for restaurants, clothing brands, salons, schools and industrial companies, and every reel is designed with a goal: reach, enquiries or sales.',
    ],
    benefits: ['Hook-first scripts', 'On-location shoots in Karachi', 'Captions & trending audio', 'Formats for every platform'],
    deliverables: ['Concept and script', 'On-site video shoot', 'Professional editing', 'Captions and sound design', 'Ad-ready versions', 'Thumbnails and covers'],
    faqs: [['Do you come to our location?', 'Yes, we shoot on location across Karachi.']],
    work: [],
  },
  {
    slug: 'graphic-design', group: 'creative', icon: 'brush', title: 'Graphic Design',
    h1: 'Graphic Design Services in Karachi',
    short: 'Logos, social posts, ad creatives and brand kits that look premium.',
    intro: [
      'Your design is the first impression of your business. We create logos, brand identities, social media posts, carousels, ad creatives, menus, flyers and banners that look consistent and premium across every platform.',
      'Every design is built in your brand colours and fonts, so your page looks like one confident brand rather than a collection of random templates.',
    ],
    benefits: ['Consistent brand look', 'Ad creatives that convert', 'Fast turnaround', 'Source files included'],
    deliverables: ['Logo and brand identity', 'Social media post templates', 'Carousels and stories', 'Ad creatives', 'Print designs and banners', 'Brand guidelines'],
    faqs: [['Do I get the source files?', 'Yes, you receive the final files and editable sources.']],
    work: ['rizigner'],
  },
  {
    slug: 'content-creation', group: 'creative', icon: 'camera', title: 'Content Creation',
    h1: 'Content Creation Agency in Karachi',
    short: 'Ideas, captions, blogs and shoots that keep your brand active.',
    intro: [
      'Running out of things to post is the most common reason brands go quiet. We plan monthly content around your products, offers, festivals and customer questions, then create the captions, photos, videos and blog articles to match.',
      'Content is written in English or Roman Urdu depending on your audience, and blog content is optimised for Google so it keeps bringing visitors for months.',
    ],
    benefits: ['Never run out of ideas', 'English & Roman Urdu content', 'SEO blog articles', 'Photos and videos included'],
    deliverables: ['Monthly content strategy', 'Captions and scripts', 'Product and lifestyle shoots', 'SEO blog articles', 'Festival and offer campaigns', 'Content calendar'],
    faqs: [['Can you write blogs for our website?', 'Yes, SEO-optimised blog articles are part of our content service.']],
    work: [],
  },
];

export const svc = (slug) => SERVICES.find((s) => s.slug === slug);
export const byGroup = (g) => SERVICES.filter((s) => s.group === g);
