'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';

export default function Empty({ title, children }) {
  const { t, to } = useLang();
  return (
    <div className="wrap page">
      <div className="empty">
        <h1 className="page-title">{title}</h1>
        <p>{children}</p>
        <Link className="btn" href={to('/shop')}>{t.cart.browse}</Link>
      </div>
    </div>
  );
}
