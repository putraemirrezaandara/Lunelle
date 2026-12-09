import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CatalogSkeleton } from '@/components/Skeletons';
import { dict } from '@/lib/i18n';
import { CATS } from '@/lib/products';
import Catalog from '../Catalog';

const REAL = CATS.filter((c) => c.id !== 'all');

export function generateStaticParams() {
  return REAL.map((c) => ({ cat: c.id }));
}

export async function generateMetadata({ params }) {
  const { lang, cat } = await params;
  const t = dict(lang);
  const found = REAL.find((c) => c.id === cat);
  return { title: found ? t.shop.metaCat(found.label[lang]) : t.notFound.title };
}

async function CategoryCatalog({ params }) {
  const { lang, cat } = await params;
  if (!REAL.some((c) => c.id === cat)) notFound();
  return <Catalog lang={lang} cat={cat} />;
}

// The category comes from the address, so it is read inside Suspense:
// the rest of the page can be prefetched once and shared by every category link.
export default function Page({ params }) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CategoryCatalog params={params} />
    </Suspense>
  );
}
