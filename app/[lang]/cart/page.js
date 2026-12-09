import { dict } from '@/lib/i18n';
import CartView from './CartView';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).cart.title };
}

export default function Page() {
  return <CartView />;
}
