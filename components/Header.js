'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';

const LINKS = [
  { href: '/katalog', nav: 'katalog', label: 'Katalog', match: ['/katalog', '/produk'] },
  { href: '/tentang', nav: 'tentang', label: 'Cerita dan garansi', match: ['/tentang'] },
  { href: '/keranjang', nav: 'keranjang', label: 'Keranjang', match: ['/keranjang', '/checkout'] },
];

export default function Header() {
  const path = usePathname();
  const { count } = useCart();
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="wordmark" href="/" aria-label="Lunelle, ke beranda">Lunelle</Link>
        <nav aria-label="Utama">
          {LINKS.map((l) => (
            <Link
              key={l.nav}
              href={l.href}
              data-nav={l.nav}
              aria-current={l.match.some((m) => path.startsWith(m)) ? 'page' : undefined}
            >
              {l.label}
              {l.nav === 'keranjang' && (
                <> <span className={count > 0 ? 'count has' : 'count'} aria-live="polite">{count}</span></>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
