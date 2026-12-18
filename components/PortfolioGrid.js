'use client';
import { useState } from 'react';
import { WorkCardClient } from './WorkCardClient';

export default function PortfolioGrid({ items, cats }) {
  const [c, setC] = useState('All');
  const list = c === 'All' ? items : items.filter((p) => p.cat.includes(c));
  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects">
        {cats.map((x) => (
          <button key={x} role="tab" aria-selected={c === x} className={c === x ? 'on' : ''} onClick={() => setC(x)}>
            {x} <small>{x === 'All' ? items.length : items.filter((p) => p.cat.includes(x)).length}</small>
          </button>
        ))}
      </div>
      <div className="work-grid">{list.map((p, i) => <WorkCardClient key={p.slug} p={p} priority={i < 3} />)}</div>
    </>
  );
}
