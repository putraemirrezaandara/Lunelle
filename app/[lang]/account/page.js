import { dict } from '@/lib/i18n';
import AccountView from './AccountView';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).account.metaTitle };
}

export default function Page() {
  return <AccountView />;
}
