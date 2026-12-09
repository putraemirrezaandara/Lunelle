import { dict } from '@/lib/i18n';
import OrderDone from './OrderDone';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).order.metaTitle };
}

export default function Page() {
  return <OrderDone />;
}
