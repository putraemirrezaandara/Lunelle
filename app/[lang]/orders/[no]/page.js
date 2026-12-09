import { Suspense } from 'react';
import { dict } from '@/lib/i18n';
import OrderDetail from './OrderDetail';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).detail.metaTitle };
}

async function Detail({ params }) {
  const { no } = await params;
  return <OrderDetail no={decodeURIComponent(no)} />;
}

// The order number comes from the address, so it is read inside Suspense.
export default function Page({ params }) {
  return (
    <Suspense fallback={<div className="wrap page" aria-busy="true" />}>
      <Detail params={params} />
    </Suspense>
  );
}
