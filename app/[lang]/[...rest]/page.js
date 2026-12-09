import { notFound } from 'next/navigation';

// Any address that matches no page shows the not-found page in the right language.
export default function Page() {
  notFound();
}
