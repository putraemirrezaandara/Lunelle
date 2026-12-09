'use client';

import Link from 'next/link';
import Art from '@/components/Art';
import { useCart, useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';
import Stepper from '@/components/Stepper';
import { rp } from '@/lib/products';

export default function CartView() {
  const { lines, total, count, setQty, toast } = useCart();
  const { lang, t, to } = useLang();
  // The saved cart is only known in the browser; wait for it instead of flashing "empty".
  if (!useHydrated()) return <div className="wrap page" aria-busy="true" />;
  if (!lines.length) return <Empty title={t.cart.emptyTitle}>{t.cart.emptyBody}</Empty>;
  return (
    <div className="wrap page">
      <h1 className="page-title">{t.cart.title}</h1>
      <div className="cart">
        <ul className="lines">
          {lines.map(({ p, qty }) => (
            <li className="line" key={p.id}>
              <Link href={to(`/product/${p.id}`)} className="art" aria-label={`${p.name}, ${p.kind[lang]}`}>
                <Art product={p} lang={lang} decorative />
              </Link>
              <div>
                <h3>{p.name}</h3>
                <p className="kind">{p.kind[lang]}</p>
                <p>{rp(p.price, lang)}</p>
              </div>
              <div className="line-end">
                <Stepper qty={qty} label={p.name} onChange={(n) => setQty(p.id, n)} />
                <strong>{rp(p.price * qty, lang)}</strong>
                <button className="link-btn" type="button" onClick={() => { setQty(p.id, 0); toast(t.cart.removed); }}>
                  {t.cart.remove}
                </button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <h2>{t.cart.summary}</h2>
          <div className="rows">
            <div><span>{t.cart.subtotalItems(count)}</span><span>{rp(total, lang)}</span></div>
            <div><span>{t.cart.shipping}</span><span>{t.cart.shippingLater}</span></div>
          </div>
          <Link className="btn wide" href={to('/checkout')}>{t.cart.next}</Link>
        </aside>
      </div>
    </div>
  );
}
