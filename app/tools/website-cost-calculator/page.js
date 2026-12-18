import { PageHero, Faq, Cta } from '@/components/Blocks';
import CostTool from '@/components/CostTool';
export const metadata = { title: 'Website Cost Calculator Pakistan', description: 'Free website cost calculator for Pakistan. Choose website type, pages and features to see an estimated price range in PKR.', alternates: { canonical: '/tools/website-cost-calculator' } };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['Free tools', '/tools'], ['Website cost calculator', '/tools/website-cost-calculator']]} eyebrow="Free tool" title="Website cost" hl="calculator" lead="Pick what you need and get an estimated price range in PKR. For an exact quote, send the result to us on WhatsApp." />
      <section className="s tight"><div className="wrap narrow"><CostTool /></div></section>
      <Faq items={[['Is this an exact price?', 'No, it is an indicative range to help you plan. Final quotes depend on design, content and integrations.'], ['Does the price include hosting and domain?', 'The estimate covers design and development. Domain and hosting are usually a small separate yearly cost.']]} />
      <Cta />
    </>
  );
}
