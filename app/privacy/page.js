import Legal from '@/components/Legal';
import { SITE } from '@/lib/data';
export const metadata = { title: 'Privacy Policy', description: 'How Frionexar Digital collects, uses and protects the information you share through our website, forms and WhatsApp.', alternates: { canonical: '/privacy' } };
export default function P() {
  return (<Legal title="Privacy Policy" slug="privacy">
    <p>This policy explains how {SITE.name} (“we”) handles information when you visit {SITE.url} or contact us.</p>
    <h2>Information we collect</h2><ul><li>Details you send us through forms, WhatsApp or email (name, phone, email, business and message).</li><li>Anonymous usage data through Google Analytics, Microsoft Clarity and the Meta Pixel, such as pages visited, device type and approximate location.</li></ul>
    <h2>How we use it</h2><p>To reply to your enquiry, prepare quotes, deliver services, improve our website and measure our advertising. We do not sell your personal information.</p>
    <h2>Cookies</h2><p>Analytics and advertising tools may set cookies. You can block or delete cookies in your browser settings.</p>
    <h2>Sharing</h2><p>We share data only with service providers that help us run our business (for example email, hosting and analytics providers) or when required by law.</p>
    <h2>Your choices</h2><p>You can ask us to access, correct or delete your information by emailing {SITE.email}.</p>
    <h2>Contact</h2><p>{SITE.name}, Karachi, Pakistan · {SITE.email} · {SITE.phone}</p>
  </Legal>);
}
