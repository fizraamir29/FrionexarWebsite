# Frionexar Digital — website (Next.js 15)

Fast, static, SEO-ready agency website: 70+ pages (services, portfolio, case studies, industries, locations, blog, tools), lead emails, WhatsApp tracking and analytics.

## 1. Deploy (GitHub → Vercel, domain stays the same)
1. Replace the files in your `frionexar.digital` repo with this folder (keep the hidden `.git` folder).
2. Run: `git add .` → `git commit -m "New website"` → `git push`
3. Vercel builds automatically. If the build fails, the live site stays on the old version (nothing breaks).
4. Undo anytime: Vercel → Deployments → **Instant Rollback**.

> Vercel **Hobby** plan is for non-commercial use only. Upgrade the project to **Pro** for a business website. Turn on **2FA** on Vercel and GitHub.

## 2. Environment variables (Vercel → Settings → Environment Variables)
See `.env.example`. Minimum:
| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.frionexar.com` |
| `SMTP_USER` | Gmail address that sends lead emails |
| `SMTP_PASS` | Gmail **App Password** (Google Account → Security → 2-Step Verification → App passwords) |
| `LEAD_TO` | `info@frionexar.com` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID (`G-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID (free heatmaps & recordings) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML-tag code (only the content value) |
| `SHEET_WEBHOOK_URL` | Optional Google Apps Script URL to log every lead in a Sheet |

After adding variables, click **Redeploy**.

## 3. What gets tracked automatically (GA4 events + Meta)
`whatsapp_click`, `call_click`, `email_click`, `social_click`, `outbound_click`, `generate_lead` (form). Each event includes the page it came from.
Every WhatsApp button pre-fills: *"Hi Frionexar! I found you on your website (frionexar.com) — <page>…"* so you know the lead came from the website.
In GA4 mark `generate_lead` and `whatsapp_click` as **Key events**.

Use tagged links in your social bios so GA4 shows the source:
- Instagram: `https://www.frionexar.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Facebook: `...?utm_source=facebook&utm_medium=social&utm_campaign=page`
- LinkedIn: `...?utm_source=linkedin&utm_medium=social&utm_campaign=page`
- Google Business Profile: `...?utm_source=google&utm_medium=organic&utm_campaign=gbp`

## 4. Edit content (no design skills needed)
| What | File |
|---|---|
| Phone, email, socials, stats, packages, FAQs | `lib/data.js` |
| All 18 services (text, FAQs, related work) | `lib/services.js` |
| Portfolio projects, case studies, reels | `lib/portfolio.js` (+ screenshot `public/work/<slug>.webp`, 800×500) |
| Blog posts, industries, locations | `lib/content.js` |
| Colours & design | `app/globals.css` |

New blog post = add one object to `POSTS` in `lib/content.js`. Sitemap, schema and menus update automatically.

## 5. After every deploy
- Google Search Console → submit `https://www.frionexar.com/sitemap.xml`
- PageSpeed check: https://pagespeed.web.dev
- Free uptime alerts: https://uptimerobot.com (monitor `https://www.frionexar.com`)

## Run locally
Node 18.18+ → `npm install` → `npm run dev` → http://localhost:3000
