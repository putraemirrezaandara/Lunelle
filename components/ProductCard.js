import Link from 'next/link';
import { href } from '@/lib/i18n';
import { rp } from '@/lib/products';
import Art from './Art';

export default function ProductCard({ product, lang }) {
  return (
    <Link className="item" href={href(lang, `/product/${product.id}`)}>
      <div className="art"><Art product={product} lang={lang} /></div>
      <h3>{product.name}</h3>
      <p className="kind">{product.kind[lang]}</p>
      <p className="price">{rp(product.price, lang)}</p>
    </Link>
  );
}
