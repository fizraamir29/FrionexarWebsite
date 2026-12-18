import { CASES, ADS_SUMMARY } from '@/lib/portfolio';
import { PageHero, CaseCard, Cta } from '@/components/Blocks';

export const metadata = {
  title: 'Results & Case Studies',
  description: `Real Meta Ads results from Frionexar Digital: ${ADS_SUMMARY.conversations} WhatsApp conversations at an average of ${ADS_SUMMARY.avg} for food, education and industrial brands in Karachi.`,
  alternates: { canonical: '/case-studies' },
};

export default function Cases() {
  return (
    <>
      <PageHero crumbs={[['Results', '/case-studies']]} eyebrow={`${ADS_SUMMARY.campaigns} campaigns · ${ADS_SUMMARY.industries.length}+ industries`} title="Real results," hl="real businesses"
        lead={`Our client Meta campaigns generated ${ADS_SUMMARY.conversations} WhatsApp conversations at an average of ${ADS_SUMMARY.avg} each. Here is how we did it.`} />
      <section className="s tight"><div className="wrap">
        <div className="case-grid">{CASES.map((c, i) => <CaseCard key={c.slug} c={c} i={i} />)}</div>
        <p className="muted small mt">Figures are rounded from Meta Ads Manager and shared with client permission. Results depend on industry, offer, creative and budget.</p>
      </div></section>
      <Cta title="Your business" hl="could be next." ctx="case studies page" />
    </>
  );
}
