'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, swapLang } from '@/lib/i18n';
import { useCart } from './CartProvider';
import { useLang } from './LangProvider';

export default function Header() {
  const pathname = usePathname();
  const { lang, t, to } = useLang();
  const { count } = useCart();
  const bare = pathname.replace(/^\/id(?=\/|$)/, '') || '/';
  const links = [
    { key: 'shop', path: '/shop', match: ['/shop', '/product'] },
    { key: 'about', path: '/about', match: ['/about'] },
    { key: 'cart', path: '/cart', match: ['/cart', '/checkout'] },
  ];
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="wordmark" href={to('/')} aria-label={t.home}>Lunelle</Link>
        <nav aria-label={t.nav.label}>
          {links.map((l) => (
            <Link
              key={l.key}
              href={to(l.path)}
              data-nav={l.key}
              aria-current={l.match.some((m) => bare.startsWith(m)) ? 'page' : undefined}
            >
              {t.nav[l.key]}
              {l.key === 'cart' && (
                <> <span className={count > 0 ? 'count has' : 'count'} aria-live="polite">{count}</span></>
              )}
            </Link>
          ))}
          <span className="lang" role="group" aria-label={t.langSwitch.label}>
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={swapLang(pathname, l)}
                hrefLang={l}
                lang={l}
                aria-label={t.langSwitch[l]}
                aria-current={l === lang ? 'true' : undefined}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </span>
        </nav>
      </div>
    </header>
  );
}
