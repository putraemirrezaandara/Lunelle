'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';
import { ORDER_KEY } from '@/lib/order';
import { PAYMENTS, rp, shippingById } from '@/lib/products';
import { useOrders } from '@/lib/useStore';

const noop = () => () => {};
const readLast = () => {
  try { return sessionStorage.getItem(ORDER_KEY); } catch { return null; }
};

export default function OrderDone() {
  const hydrated = useHydrated();
  const lastNo = useSyncExternalStore(noop, readLast, () => null);
  const orders = useOrders();
  const { lang, t, to } = useLang();
  const o = t.order;
  if (!hydrated) return <div className="wrap page" aria-busy="true" />;

  const order = orders.find((x) => x.no === lastNo);
  if (!order) return <Empty title={o.noneTitle}>{o.noneBody}</Empty>;

  const payment = PAYMENTS.find((m) => m.id === order.payment);
  const ship = shippingById(order.ship);
  const count = order.lines.reduce((n, l) => n + l.qty, 0);
  return (
    <div className="wrap done">
      <div className="moon" aria-hidden="true" />
      <h1>{o.title(order.address.nama.split(' ')[0])}</h1>
      <p>{o.body}</p>
      <div className="box rows">
        <div><span>{o.number}</span><strong>{order.no}</strong></div>
        <div><span>{o.items}</span><span>{count}</span></div>
        <div><span>{o.shipTo}</span><span>{order.address.kota}</span></div>
        <div><span>{t.detail.courier}</span><span>{ship ? ship.label[lang] : order.ship}</span></div>
        <div><span>{o.payment}</span><span>{payment ? payment.label[lang] : order.payment}</span></div>
        <div className="total"><span>{t.checkout.total}</span><span>{rp(order.total, lang)}</span></div>
      </div>
      <p className="muted">{o.prototype}</p>
      <p className="done-action hero-actions">
        <Link className="btn" href={to(`/orders/${order.no}`)}>{o.track}</Link>
        <Link className="btn ghost" href={to('/shop')}>{o.back}</Link>
      </p>
    </div>
  );
}
