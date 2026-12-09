'use client';

import Link from 'next/link';
import { useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';
import { useNow } from '@/components/OrderStatus';
import { PAYMENTS, byId, rp, shippingById } from '@/lib/products';
import { canSee } from '@/lib/store';
import { formatTime, resiFor, timeline } from '@/lib/tracking';
import { useOrders, useUser, useVerifiedRaw } from '@/lib/useStore';

const call = (v, arg) => (typeof v === 'function' ? v(arg) : v);

export default function OrderDetail({ no }) {
  const hydrated = useHydrated();
  const orders = useOrders();
  const user = useUser();
  const verified = useVerifiedRaw();
  const now = useNow();
  const { lang, t, to } = useLang();
  const d = t.detail;

  if (!hydrated) return <div className="wrap page" aria-busy="true" />;
  const order = orders.find((o) => o.no === no);
  if (!order || !canSee(order, user, verified)) {
    return (
      <div className="wrap page">
        <div className="empty">
          <h1 className="page-title">{d.notFoundTitle}</h1>
          <p>{d.notFoundBody}</p>
          <Link className="btn" href={to('/track')}>{d.notFoundAction}</Link>
        </div>
      </div>
    );
  }

  const ship = shippingById(order.ship);
  const courier = ship ? ship.courier : '';
  const payment = PAYMENTS.find((m) => m.id === order.payment);
  const { steps, current, shipped } = timeline(order, now);
  const arg = { shipped: courier, transit: order.address.kota, delivered: order.address.kota };
  const mine = user && order.email === user.email;

  return (
    <div className="wrap page">
      <Link className="back" href={mine ? to('/account') : to('/track')}>{mine ? d.backAccount : d.backTrack}</Link>
      <div className="order-head">
        <h1 className="page-title">{order.no}</h1>
        <span className={current === 'delivered' ? 'status delivered' : 'status'}>{d.short[current]}</span>
      </div>
      <p className="muted">{d.placed(formatTime(order.createdAt, lang))}</p>

      <div className="cart">
        <section>
          <h2 className="sub">{d.status}</h2>
          <ol className="timeline">
            {[...steps].reverse().map((s) => {
              const [label, note] = d.steps[s.key];
              const cls = s.key === current ? 'now done' : s.done ? 'done' : '';
              return (
                <li key={s.key} className={cls} aria-current={s.key === current ? 'step' : undefined}>
                  <strong>{call(label, courier)}</strong>
                  {s.done && <span className="note">{call(note, arg[s.key])}</span>}
                  {s.done && <span className="when">{formatTime(s.at, lang)}</span>}
                </li>
              );
            })}
          </ol>
          <p className="hint">{d.simNote}</p>
        </section>

        <aside className="summary">
          <h2>{d.shipment}</h2>
          <div className="rows">
            <div><span>{d.courier}</span><span>{ship ? ship.label[lang] : order.ship}</span></div>
          </div>
          <p className="label-sm">{d.resi}</p>
          {shipped ? <p className="resi">{resiFor(order)}</p> : <p className="muted small">{d.resiPending}</p>}
          <p className="label-sm">{d.to}</p>
          <p className="address">
            {order.address.nama}<br />{order.address.alamat}<br />{order.address.kota} {order.address.kodepos}
          </p>

          <h2 className="sub-aside">{d.items}</h2>
          <ul className="mini">
            {order.lines.map((l) => {
              const p = byId(l.id);
              return (
                <li key={l.id}>
                  <span>{l.qty} &times; {p ? `${p.name}, ${p.kind[lang].toLowerCase()}` : l.id}</span>
                  <span>{rp(l.price * l.qty, lang)}</span>
                </li>
              );
            })}
          </ul>
          <div className="rows">
            <div><span>{t.checkout.subtotal}</span><span>{rp(order.subtotal, lang)}</span></div>
            <div><span>{t.cart.shipping}</span><span>{rp(order.shipPrice, lang)}</span></div>
            <div><span>{d.payment}</span><span>{payment ? payment.label[lang] : order.payment}</span></div>
            <div className="total"><span>{t.checkout.total}</span><span>{rp(order.total, lang)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
