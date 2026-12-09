import { dict } from '@/lib/i18n';
import TrackForm from './TrackForm';

export async function generateMetadata({ params }) {
  return { title: dict((await params).lang).track.metaTitle };
}

export default function Page() {
  return <TrackForm />;
}
