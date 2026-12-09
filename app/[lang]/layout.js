import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import LangProvider from '@/components/LangProvider';
import { LOCALES, dict, href, isLocale } from '@/lib/i18n';
import '../globals.css';

const display = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-body' });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const t = dict((await params).lang);
  return { title: { default: t.metaTitle, template: '%s | Lunelle' }, description: t.metaDesc };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict(lang);
  const to = (path) => href(lang, path);
  return (
    <html lang={t.htmlLang} className={`${display.variable} ${body.variable}`}>
      <body>
        <p className="notice">{t.notice}</p>
        <LangProvider lang={lang}>
          <CartProvider>
            <Header />
            <main>{children}</main>
          </CartProvider>
        </LangProvider>
        <footer className="foot">
          <div className="wrap foot-grid">
            <div>
              <p className="wordmark small">Lunelle</p>
              <p className="muted">{t.foot.tagline}</p>
            </div>
            <div>
              <h2>{t.foot.shop}</h2>
              <Link href={to('/shop')}>{t.foot.all}</Link>
              <Link href={to('/cart')}>{t.foot.cart}</Link>
              <Link href={to('/about')}>{t.foot.care}</Link>
              <Link href={to('/track')}>{t.foot.track}</Link>
              <Link href={to('/account')}>{t.foot.account}</Link>
            </div>
            <div>
              <h2>{t.foot.marketplaces}</h2>
              <span>Shopee</span>
              <span>Tokopedia</span>
              <span>TikTok Shop</span>
            </div>
            <div>
              <h2>{t.foot.social}</h2>
              <span>Instagram</span>
              <span>TikTok</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
