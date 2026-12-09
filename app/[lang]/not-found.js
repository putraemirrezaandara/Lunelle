'use client';

import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';

export default function NotFound() {
  const { t } = useLang();
  return <Empty title={t.notFound.title}>{t.notFound.body}</Empty>;
}
