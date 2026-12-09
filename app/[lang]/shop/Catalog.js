import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { dict, href } from '@/lib/i18n';
import { CATS, PRODUCTS } from '@/lib/products';

export default function Catalog({ lang, cat = 'all' }) {
  const t = dict(lang);
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  return (
    <div className="wrap page">
      <h1 className="page-title">{t.shop.title}</h1>
      <nav className="filters" aria-label={t.shop.filter}>
        {CATS.map((c) => (
          <Link
            key={c.id}
            href={href(lang, c.id === 'all' ? '/shop' : `/shop/${c.id}`)}
            aria-current={c.id === cat ? 'page' : undefined}
          >
            {c.label[lang]}
          </Link>
        ))}
      </nav>
      <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} lang={lang} />)}</div>
    </div>
  );
}
