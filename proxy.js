import { NextResponse } from 'next/server';
import { DEFAULT_LOCALE } from './lib/i18n';

// English is the default and has no prefix in the address: /shop is served from /en/shop.
// Indonesian lives under /id. Anyone typing /en/... is sent to the address without it.
export function proxy(request) {
  const { pathname } = request.nextUrl;
  if (pathname === '/id' || pathname.startsWith('/id/')) return;

  const url = request.nextUrl.clone();
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(url);
  }
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next's own files and anything with a file extension (favicon, images).
  matcher: ['/((?!_next/|.*\\.[\\w]+$).*)'],
};
