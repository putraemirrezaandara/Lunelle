import Link from 'next/link';
import Art from '@/components/Art';
import ProductCard from '@/components/ProductCard';
import { dict, href } from '@/lib/i18n';
import { CATS, PRODUCTS, byId } from '@/lib/products';

const TIMES = [['08.00', '24%'], ['12.00', '44%'], ['17.00', '64%'], ['19.00', '84%'], ['21.00', '104%']];
const PICKS = ['torsade', 'goutte', 'fin', 'ouvert-ring'].map(byId);
const CAT_ART = { earrings: 'torsade', necklaces: 'goutte', bracelets: 'fin', rings: 'brillant' };

export default async function Home({ params }) {
  const { lang } = await params;
  const t = dict(lang);
  const to = (path) => href(lang, path);
  return (
    <>
      <div className="wrap hero">
        <div className="hero-copy">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.body}</p>
          <div className="hero-actions">
            <Link className="btn" href={to('/shop')}>{t.hero.shop}</Link>
            <Link className="btn ghost" href={to('/about')}>{t.hero.warranty}</Link>
          </div>
        </div>
        <aside className="day" aria-label={t.day.title}>
          <h2>{t.day.title}</h2>
          <ol>
            {TIMES.map(([time, p], i) => (
              <li key={time}>
                <div className="moon" style={{ '--p': p, '--d': `${0.15 + i * 0.22}s` }} aria-hidden="true" />
                <time>{time}</time>
                <span>{t.day.phases[i]}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <section className="wrap section">
        <div className="section-head">
          <h2>{t.picks.title}</h2>
          <Link href={to('/shop')}>{t.picks.all(PRODUCTS.length)}</Link>
        </div>
        <div className="grid">{PICKS.map((p) => <ProductCard key={p.id} product={p} lang={lang} />)}</div>
      </section>

      <section className="band section">
        <div className="wrap">
          <h2>{t.promises.title}</h2>
          <div className="promises">
            {t.promises.items.map(([title, text]) => (
              <div key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>{t.byType}</h2></div>
        <div className="cats">
          {CATS.filter((c) => CAT_ART[c.id]).map((c) => (
            <Link key={c.id} href={to(`/shop/${c.id}`)}>
              <span>{c.label[lang]}</span>
              <Art product={byId(CAT_ART[c.id])} lang={lang} decorative />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
