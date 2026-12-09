import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCart from '@/components/AddToCart';
import Art from '@/components/Art';
import { PRODUCTS, byId, rp } from '@/lib/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = byId(id);
  return p ? { title: `${p.name}, ${p.kind.toLowerCase()}`, description: p.desc } : { title: 'Halaman tidak ada' };
}

export default async function Page({ params }) {
  const { id } = await params;
  const p = byId(id);
  if (!p) notFound();
  return (
    <div className="wrap page">
      <Link className="back" href="/katalog">Kembali ke katalog</Link>
      <div className="detail">
        <div className="art-wrap">
          <div className="art"><Art product={p} /></div>
          <small>Foto produk menyusul</small>
        </div>
        <div>
          <p className="kind">{p.kind}</p>
          <h1>{p.name}</h1>
          <p className="price">{rp(p.price)}</p>
          <p className="desc">{p.desc}</p>
          <AddToCart id={p.id} name={p.name} />
          <dl className="facts">
            <div><dt>Bahan</dt><dd>Stainless steel, warna perak</dd></div>
            <div><dt>Ukuran</dt><dd>{p.cat === 'cincin' || p.v === 'open' ? 'Bisa disesuaikan' : 'Satu ukuran'}</dd></div>
            <div><dt>Pengiriman</dt><dd>Pre-order, dikirim 5 sampai 7 hari kerja setelah pembayaran</dd></div>
            <div><dt>Garansi</dt><dd>Ganti baru jika berkarat. <Link href="/tentang">Baca syaratnya</Link></dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
