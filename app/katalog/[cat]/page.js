import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import { CATS } from '@/lib/products';

const REAL = CATS.filter((c) => c.id !== 'semua');

export function generateStaticParams() {
  return REAL.map((c) => ({ cat: c.id }));
}

export async function generateMetadata({ params }) {
  const { cat } = await params;
  const found = REAL.find((c) => c.id === cat);
  return { title: found ? `Katalog ${found.label.toLowerCase()}` : 'Halaman tidak ada' };
}

export default async function Page({ params }) {
  const { cat } = await params;
  if (!REAL.some((c) => c.id === cat)) notFound();
  return <Catalog cat={cat} />;
}
