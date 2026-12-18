import Legal from '@/components/Legal';
import { SITE } from '@/lib/data';
export const metadata = { title: 'Refund Policy', description: 'Refund policy for Frionexar Digital website, app and automation projects, monthly marketing plans and ad spend.', alternates: { canonical: '/refund' } };
export default function P() {
  return (<Legal title="Refund Policy" slug="refund">
    <h2>Projects</h2><p>If you cancel before work starts, the advance is refunded minus any third-party costs already paid (such as domains or themes). Once design or development has started, the advance covers work completed and is non-refundable.</p>
    <h2>Monthly services</h2><p>Monthly plans can be cancelled with 7 days’ notice before the next billing date. Months already started are not refunded.</p>
    <h2>Ad spend</h2><p>Money paid directly to Meta, Google or other platforms is controlled by those platforms and is not refundable by us.</p>
    <h2>Questions</h2><p>Email {SITE.email} or WhatsApp {SITE.phone}.</p>
  </Legal>);
}
