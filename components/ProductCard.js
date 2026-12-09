import Link from 'next/link';
import Art from './Art';
import { rp } from '@/lib/products';

export default function ProductCard({ product }) {
  return (
    <Link className="item" href={`/produk/${product.id}`}>
      <div className="art"><Art product={product} /></div>
      <h3>{product.name}</h3>
      <p className="kind">{product.kind}</p>
      <p className="price">{rp(product.price)}</p>
    </Link>
  );
}
