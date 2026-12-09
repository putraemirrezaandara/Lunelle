'use client';

import Link from 'next/link';
import { CATS } from '@/lib/products';
import { useLang } from './LangProvider';

// Shown for the moment between a click and the product or category arriving.
// They match the final layout so nothing jumps when the content lands.

export function CatalogSkeleton() {
  const { lang, t, to } = useLang();
  return (
    <div className="wrap page" aria-busy="true">
      <h1 className="page-title">{t.shop.title}</h1>
      <nav className="filters" aria-label={t.shop.filter}>
        {CATS.map((c) => (
          <Link key={c.id} href={to(c.id === 'all' ? '/shop' : `/shop/${c.id}`)}>{c.label[lang]}</Link>
        ))}
      </nav>
      <div className="grid">
        {[0, 1, 2, 3].map((i) => <div key={i} className="art" />)}
      </div>
    </div>
  );
}

export function ProductSkeleton() {
  const { t, to } = useLang();
  return (
    <div className="wrap page" aria-busy="true">
      <Link className="back" href={to('/shop')}>{t.product.back}</Link>
      <div className="detail">
        <div className="art-wrap"><div className="art" /></div>
        <div />
      </div>
    </div>
  );
}
