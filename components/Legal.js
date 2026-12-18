import { PageHero } from './Blocks';
export default function Legal({ title, slug, children }) {
  return (<><PageHero crumbs={[[title, `/${slug}`]]} title={title} lead="How Frionexar Digital handles this, in plain language." /><section className="s tight"><div className="wrap narrow prose">{children}</div></section></>);
}
