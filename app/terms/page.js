import Legal from '@/components/Legal';
import { SITE } from '@/lib/data';
export const metadata = { title: 'Terms of Service', description: 'Terms that apply when you use the Frionexar Digital website or hire us for websites, apps, marketing and automation.', alternates: { canonical: '/terms' } };
export default function P() {
  return (<Legal title="Terms of Service" slug="terms">
    <p>By using {SITE.url} or hiring {SITE.name}, you agree to these terms.</p>
    <h2>Services</h2><p>The scope, deliverables, timeline and price of every project are agreed in writing before work starts. Anything outside that scope is quoted separately.</p>
    <h2>Payments</h2><p>Projects normally require an advance payment before work begins, with the balance due on delivery. Monthly services are billed in advance.</p>
    <h2>Ownership</h2><p>After full payment, you own the final deliverables, including website code, designs and content created for you. We may show the work in our portfolio unless you ask us not to.</p>
    <h2>Advertising results</h2><p>We manage campaigns professionally but cannot guarantee specific sales, rankings or results, as these depend on platforms, markets and factors outside our control.</p>
    <h2>Third-party platforms</h2><p>Hosting, domains, Shopify, Meta, Google and other platforms are subject to their own terms and fees.</p>
    <h2>Liability</h2><p>Our liability is limited to the amount paid for the specific service concerned.</p>
    <h2>Contact</h2><p>{SITE.email} · {SITE.phone}</p>
  </Legal>);
}
