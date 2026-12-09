import Link from 'next/link';
import ProductCard from './ProductCard';
import { CATS, PRODUCTS } from '@/lib/products';

export default function Catalog({ cat = 'semua' }) {
  const list = cat === 'semua' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  return (
    <div className="wrap page">
      <h1 className="page-title">Katalog</h1>
      <nav className="filters" aria-label="Saring berdasarkan jenis">
        {CATS.map((c) => (
          <Link
            key={c.id}
            href={c.id === 'semua' ? '/katalog' : `/katalog/${c.id}`}
            aria-current={c.id === cat ? 'page' : undefined}
          >
            {c.label}
          </Link>
        ))}
      </nav>
      <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}
