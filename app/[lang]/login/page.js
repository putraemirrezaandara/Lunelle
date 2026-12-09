import { Suspense } from 'react';
import { dict } from '@/lib/i18n';
import LoginForm from './LoginForm';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).auth.loginTitle };
}

// The form reads ?next= from the address, so it sits inside Suspense.
export default function Page() {
  return (
    <Suspense fallback={<div className="wrap page" aria-busy="true" />}>
      <LoginForm />
    </Suspense>
  );
}
