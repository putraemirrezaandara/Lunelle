import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import AddToCart from '@/components/AddToCart';
import Art from '@/components/Art';
import { ProductSkeleton } from '@/components/Skeletons';
import { dict, href } from '@/lib/i18n';
import { PRODUCTS, byId, rp } from '@/lib/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  const p = byId(id);
  if (!p) return { title: dict(lang).notFound.title };
  return { title: `${p.name}, ${p.kind[lang].toLowerCase()}`, description: p.desc[lang] };
}

async function ProductDetail({ params }) {
  const { lang, id } = await params;
  const p = byId(id);
  if (!p) notFound();
  const t = dict(lang);
  const f = t.product.facts;
  const adjustable = p.cat === 'rings' || p.v === 'open';
  return (
    <div className="wrap page">
      <Link className="back" href={href(lang, '/shop')}>{t.product.back}</Link>
      <div className="detail">
        <div className="art-wrap">
          <div className="art"><Art product={p} lang={lang} /></div>
          <small>{t.product.photoSoon}</small>
        </div>
        <div>
          <p className="kind">{p.kind[lang]}</p>
          <h1>{p.name}</h1>
          <p className="price">{rp(p.price, lang)}</p>
          <p className="desc">{p.desc[lang]}</p>
          <AddToCart id={p.id} name={p.name} />
          <dl className="facts">
            <div><dt>{f.material[0]}</dt><dd>{f.material[1]}</dd></div>
            <div><dt>{f.size[0]}</dt><dd>{adjustable ? f.size[1] : f.size[2]}</dd></div>
            <div><dt>{f.shipping[0]}</dt><dd>{f.shipping[1]}</dd></div>
            <div>
              <dt>{f.warranty[0]}</dt>
              <dd>{f.warranty[1]} <Link href={href(lang, '/about')}>{f.warranty[2]}</Link></dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

// The product comes from the address, so it is read inside Suspense:
// the rest of the page can be prefetched once and shared by every product link.
export default function Page({ params }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
