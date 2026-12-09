import Empty from '@/components/Empty';

export const metadata = { title: 'Halaman tidak ada' };

export default function NotFound() {
  return (
    <Empty title="Halaman ini tidak ada">
      Alamatnya mungkin salah ketik, atau produknya sudah tidak dijual.
    </Empty>
  );
}
