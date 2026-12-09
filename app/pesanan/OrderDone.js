'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { rp } from '@/lib/products';

const noop = () => () => {};
const readOrder = () => {
  try { return sessionStorage.getItem('lunelle-order'); } catch { return null; }
};

export default function OrderDone() {
  const hydrated = useHydrated();
  const raw = useSyncExternalStore(noop, readOrder, () => null);
  if (!hydrated) return <div className="wrap page" aria-busy="true" />;

  let o = null;
  try { o = JSON.parse(raw); } catch { /* unreadable order: treat as none */ }
  if (!o) {
    return (
      <Empty title="Belum ada pesanan">
        Pesanan yang baru dibuat muncul di sini. Mulai dari katalog untuk membuat pesanan pertamamu.
      </Empty>
    );
  }
  return (
    <div className="wrap done">
      <div className="moon" aria-hidden="true" />
      <h1>Pesanan dibuat, {o.nama.split(' ')[0]}.</h1>
      <p>Simpan nomor pesananmu. Rincian pembayaran dan kabar pengiriman dikirim lewat WhatsApp.</p>
      <div className="box rows">
        <div><span>Nomor pesanan</span><strong>{o.no}</strong></div>
        <div><span>Jumlah barang</span><span>{o.barang}</span></div>
        <div><span>Dikirim ke</span><span>{o.kota}</span></div>
        <div><span>Cara bayar</span><span>{o.bayar}</span></div>
        <div className="total"><span>Total</span><span>{rp(o.total)}</span></div>
      </div>
      <p className="muted">Ini prototipe, jadi tidak ada tagihan yang benar-benar dibuat.</p>
      <p className="done-action"><Link className="btn" href="/katalog">Kembali ke katalog</Link></p>
    </div>
  );
}
