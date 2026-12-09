'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { LOCALES, swapLang } from '@/lib/i18n';
import { useUser } from '@/lib/useStore';
import { useCart } from './CartProvider';
import { useLang } from './LangProvider';

/** Reads the address to mark the current page and build the language links. */
function LiveHeader() {
  return <HeaderView pathname={usePathname()} />;
}

// The address is URL data, so it is read inside Suspense. Until it arrives the same
// header shows without the current-page marks.
export default function Header() {
  return (
    <Suspense fallback={<HeaderView pathname={null} />}>
      <LiveHeader />
    </Suspense>
  );
}

function HeaderView({ pathname }) {
  const { lang, t, to } = useLang();
  const { count } = useCart();
  const user = useUser();
  const bare = pathname === null ? null : pathname.replace(/^\/id(?=\/|$)/, '') || '/';
  const links = [
    { key: 'shop', path: '/shop', match: ['/shop', '/product'] },
    { key: 'about', path: '/about', match: ['/about'] },
    { key: 'cart', path: '/cart', match: ['/cart', '/checkout'] },
    user
      ? { key: 'account', path: '/account', match: ['/account', '/orders'] }
      : { key: 'login', path: '/login', match: ['/login', '/register'] },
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
              aria-current={bare && l.match.some((m) => bare.startsWith(m)) ? 'page' : undefined}
            >
              {l.key === 'cart' ? (
                <>
                  <svg className="bag" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 7h12l-1 10H5L4 7Z M7 7V5.5a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                  <span className="cart-word">{t.nav.cart}</span>{' '}
                  <span className={count > 0 ? 'count has' : 'count'} aria-live="polite">{count}</span>
                </>
              ) : t.nav[l.key]}
            </Link>
          ))}
          <span className="lang" role="group" aria-label={t.langSwitch.label}>
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={swapLang(pathname ?? '/', l)}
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
