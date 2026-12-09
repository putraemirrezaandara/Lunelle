import { dict } from '@/lib/i18n';
import Catalog from './Catalog';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).shop.title };
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <Catalog lang={lang} />;
}
