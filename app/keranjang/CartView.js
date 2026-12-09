'use client';

import Link from 'next/link';
import Art from '@/components/Art';
import { useCart, useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import Stepper from '@/components/Stepper';
import { rp } from '@/lib/products';

export default function CartView() {
  const { lines, total, count, setQty, toast } = useCart();
  // The saved cart is only known in the browser; wait for it instead of flashing "empty".
  if (!useHydrated()) return <div className="wrap page" aria-busy="true" />;
  if (!lines.length) {
    return (
      <Empty title="Keranjangmu masih kosong">
        Pilih perhiasan dari katalog, lalu kembali ke sini untuk menyelesaikan pesanan.
      </Empty>
    );
  }
  return (
    <div className="wrap page">
      <h1 className="page-title">Keranjang</h1>
      <div className="cart">
        <ul className="lines">
          {lines.map(({ p, qty }) => (
            <li className="line" key={p.id}>
              <Link href={`/produk/${p.id}`} className="art" aria-label={`${p.kind} ${p.name}`}>
                <Art product={p} decorative />
              </Link>
              <div>
                <h3>{p.name}</h3>
                <p className="kind">{p.kind}</p>
                <p>{rp(p.price)}</p>
              </div>
              <div className="line-end">
                <Stepper qty={qty} label={p.name} onChange={(n) => setQty(p.id, n)} />
                <strong>{rp(p.price * qty)}</strong>
                <button
                  className="link-btn"
                  type="button"
                  onClick={() => { setQty(p.id, 0); toast('Barang dihapus dari keranjang'); }}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <h2>Ringkasan</h2>
          <div className="rows">
            <div><span>Subtotal ({count} barang)</span><span>{rp(total)}</span></div>
            <div><span>Ongkos kirim</span><span>Dihitung di langkah berikutnya</span></div>
          </div>
          <Link className="btn wide" href="/checkout">Lanjut ke pembayaran</Link>
        </aside>
      </div>
    </div>
  );
}
