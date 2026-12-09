import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google';
import Link from 'next/link';
import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import './globals.css';

const display = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: {
    default: 'Lunelle, perhiasan harian untuk kantor dan sesudahnya',
    template: '%s | Lunelle',
  },
  description:
    'Perhiasan stainless steel Lunelle untuk dipakai dari jam kerja sampai malam. Diuji sebelum dijual dan bergaransi ganti baru jika berkarat.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <p className="notice">
          Ini prototipe desain. Pembayaran belum aktif dan foto produk masih berupa gambar pengganti.
        </p>
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
        <footer className="foot">
          <div className="wrap foot-grid">
            <div>
              <p className="wordmark small">Lunelle</p>
              <p className="muted">Perhiasan harian untuk perempuan yang harinya panjang.</p>
            </div>
            <div>
              <h2>Belanja</h2>
              <Link href="/katalog">Semua produk</Link>
              <Link href="/keranjang">Keranjang</Link>
              <Link href="/tentang">Garansi dan perawatan</Link>
            </div>
            <div>
              <h2>Segera di marketplace</h2>
              <span>Shopee</span>
              <span>Tokopedia</span>
              <span>TikTok Shop</span>
            </div>
            <div>
              <h2>Segera di media sosial</h2>
              <span>Instagram</span>
              <span>TikTok</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
