import { Suspense } from 'react';
import { dict } from '@/lib/i18n';
import RegisterForm from './RegisterForm';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).auth.registerTitle };
}

// The form reads ?next= from the address, so it sits inside Suspense.
export default function Page() {
  return (
    <Suspense fallback={<div className="wrap page" aria-busy="true" />}>
      <RegisterForm />
    </Suspense>
  );
}
