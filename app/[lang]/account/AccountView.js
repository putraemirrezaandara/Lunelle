'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart, useHydrated } from '@/components/CartProvider';
import { useLang } from '@/components/LangProvider';
import { useNow } from '@/components/OrderStatus';
import { rp } from '@/lib/products';
import { logout } from '@/lib/store';
import { formatTime, timeline } from '@/lib/tracking';
import { useOrders, useUser } from '@/lib/useStore';

export default function AccountView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useUser();
  const orders = useOrders();
  const now = useNow();
  const { toast } = useCart();
  const { lang, t, to } = useLang();
  const a = t.account;

  if (!hydrated) return <div className="wrap page" aria-busy="true" />;
  if (!user) {
    return (
      <div className="wrap page">
        <div className="empty">
          <h1 className="page-title">{a.needTitle}</h1>
          <p>{a.needBody}</p>
          <Link className="btn" href={`${to('/login')}?next=${encodeURIComponent(to('/account'))}`}>{a.needAction}</Link>
        </div>
      </div>
    );
  }

  const mine = orders.filter((o) => o.email === user.email).sort((x, y) => y.createdAt - x.createdAt);

  return (
    <div className="wrap page">
      <h1 className="page-title">{a.title(user.name.split(' ')[0])}</h1>
      <div className="account">
        <section>
          <h2>{a.orders}</h2>
          {mine.length === 0 ? (
            <div className="empty-inline">
              <p>{a.none}</p>
              <Link className="btn" href={to('/shop')}>{t.cart.browse}</Link>
            </div>
          ) : (
            <ul className="orders">
              {mine.map((o) => {
                const { current } = timeline(o, now);
                const count = o.lines.reduce((n, l) => n + l.qty, 0);
                return (
                  <li key={o.no}>
                    <Link href={to(`/orders/${o.no}`)}>
                      <strong>{o.no}</strong>
                      <span className={current === 'delivered' ? 'status delivered' : 'status'}>{t.detail.short[current]}</span>
                      <span className="meta">{formatTime(o.createdAt, lang)}, {a.items(count)}</span>
                      <span className="meta total-cell">{rp(o.total, lang)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <aside className="summary">
          <h2>{a.details}</h2>
          <dl className="profile">
            <div><dt>{t.auth.fields.name[0]}</dt><dd>{user.name}</dd></div>
            <div><dt>{t.auth.fields.email[0]}</dt><dd>{user.email}</dd></div>
            <div><dt>{t.auth.fields.hp[0]}</dt><dd>{user.hp}</dd></div>
          </dl>
          <button
            className="btn ghost wide"
            type="button"
            onClick={() => { logout(); toast(t.auth.loggedOut); router.push(to('/')); }}
          >
            {a.logout}
          </button>
        </aside>
      </div>
    </div>
  );
}
