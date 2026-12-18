import { PageHero, Faq, Cta } from '@/components/Blocks';
import WaTool from '@/components/WaTool';
export const metadata = { title: 'Free WhatsApp Link Generator', description: 'Create a free WhatsApp click-to-chat link with a pre-filled message for Instagram bio, Facebook ads, websites and QR codes. Works with Pakistani numbers.', alternates: { canonical: '/tools/whatsapp-link-generator' } };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['Free tools', '/tools'], ['WhatsApp link generator', '/tools/whatsapp-link-generator']]} eyebrow="Free tool" title="WhatsApp link" hl="generator" lead="Turn your number into a click-to-chat link with a ready message. Paste it in your Instagram bio, ads or website." />
      <section className="s tight"><div className="wrap narrow"><WaTool /></div></section>
      <Faq items={[['How do I write a Pakistani number?', 'Use the country code without + or the leading zero: 0337 1234567 becomes 923371234567. The tool does this for you.'], ['Is this the official WhatsApp link format?', 'Yes. wa.me links are WhatsApp’s official click-to-chat format.'], ['Can I track clicks?', 'Yes. On a website, track clicks with Google Analytics events; we set this up for our clients.']]} />
      <Cta />
    </>
  );
}
