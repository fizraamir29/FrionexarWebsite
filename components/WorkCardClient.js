// Same markup as WorkCard, safe to import from client components.
import Link from 'next/link';
import Image from 'next/image';

export function WorkCardClient({ p, priority }) {
  return (
    <Link href={`/portfolio/${p.slug}`} className="work">
      <div className="shot">
        <div className="bar" aria-hidden="true"><i /><i /><i /><span>{p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')}</span></div>
        <Image src={`/work/${p.slug}.webp`} alt={`${p.name} website designed and built by Frionexar Digital`} width={800} height={500} sizes="(max-width: 700px) 90vw, 420px" priority={priority} />
      </div>
      <div className="work-meta">
        <div><h3>{p.name}</h3><p>{p.industry}</p></div>
        <div className="tags"><span className="tag">{p.type}</span><span className="tag live">● {p.country}</span></div>
      </div>
    </Link>
  );
}
