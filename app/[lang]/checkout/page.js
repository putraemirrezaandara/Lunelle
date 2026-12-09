import { dict } from '@/lib/i18n';
import CheckoutForm from './CheckoutForm';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).checkout.title };
}

export default function Page() {
  return <CheckoutForm />;
}
