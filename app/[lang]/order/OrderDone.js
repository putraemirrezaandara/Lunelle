'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';
import { ORDER_KEY } from '@/lib/order';
import { PAYMENTS, rp } from '@/lib/products';

const noop = () => () => {};
const readOrder = () => {
  try { return sessionStorage.getItem(ORDER_KEY); } catch { return null; }
};

export default function OrderDone() {
  const hydrated = useHydrated();
  const raw = useSyncExternalStore(noop, readOrder, () => null);
  const { lang, t, to } = useLang();
  const o = t.order;
  if (!hydrated) return <div className="wrap page" aria-busy="true" />;

  let order = null;
  try { order = JSON.parse(raw); } catch { /* unreadable order: treat as none */ }
  if (!order) return <Empty title={o.noneTitle}>{o.noneBody}</Empty>;

  const payment = PAYMENTS.find((m) => m.id === order.bayar);
  return (
    <div className="wrap done">
      <div className="moon" aria-hidden="true" />
      <h1>{o.title(order.nama.split(' ')[0])}</h1>
      <p>{o.body}</p>
      <div className="box rows">
        <div><span>{o.number}</span><strong>{order.no}</strong></div>
        <div><span>{o.items}</span><span>{order.barang}</span></div>
        <div><span>{o.shipTo}</span><span>{order.kota}</span></div>
        <div><span>{o.payment}</span><span>{payment ? payment.label[lang] : order.bayar}</span></div>
        <div className="total"><span>{t.checkout.total}</span><span>{rp(order.total, lang)}</span></div>
      </div>
      <p className="muted">{o.prototype}</p>
      <p className="done-action"><Link className="btn" href={to('/shop')}>{o.back}</Link></p>
    </div>
  );
}
