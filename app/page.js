import Link from 'next/link';
import Art from '@/components/Art';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS, byId } from '@/lib/products';

const PHASES = [
  ['08.00', 'Rapat pagi', '24%'],
  ['12.00', 'Makan siang', '44%'],
  ['17.00', 'Pulang kantor', '64%'],
  ['19.00', 'Makan malam', '84%'],
  ['21.00', 'Jalan pulang', '104%'],
];
const PICKS = ['torsade', 'goutte', 'fin', 'ouvert-ring'].map(byId);
const CAT_LINKS = [
  { id: 'anting', label: 'Anting', art: byId('torsade') },
  { id: 'kalung', label: 'Kalung', art: byId('goutte') },
  { id: 'gelang', label: 'Gelang', art: byId('fin') },
  { id: 'cincin', label: 'Cincin', art: byId('brillant') },
];

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div className="hero-copy">
          <h1>Dipakai pagi, masih bagus sampai malam.</h1>
          <p>
            Perhiasan stainless steel untuk hari kerja yang panjang. Ringan di telinga, rapi di balik kemeja,
            dan tetap pantas saat rencana berlanjut setelah jam lima.
          </p>
          <div className="hero-actions">
            <Link className="btn" href="/katalog">Lihat katalog</Link>
            <Link className="btn ghost" href="/tentang">Baca garansinya</Link>
          </div>
        </div>
        <aside className="day" aria-label="Satu perhiasan sepanjang hari">
          <h2>Satu perhiasan, sepanjang hari</h2>
          <ol>
            {PHASES.map(([time, label, p], i) => (
              <li key={time}>
                <div className="moon" style={{ '--p': p, '--d': `${0.15 + i * 0.22}s` }} aria-hidden="true" />
                <time>{time}</time>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <section className="wrap section">
        <div className="section-head">
          <h2>Yang paling sering dipakai</h2>
          <Link href="/katalog">Lihat semua {PRODUCTS.length} produk</Link>
        </div>
        <div className="grid">{PICKS.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="band section">
        <div className="wrap">
          <h2>Tiga hal yang kami janjikan</h2>
          <div className="promises">
            <div>
              <h3>Diuji sebelum dijual</h3>
              <p>Setiap desain kami rendam dan pakai sendiri selama dua minggu. Yang berubah warna tidak masuk katalog.</p>
            </div>
            <div>
              <h3>Diganti kalau berkarat</h3>
              <p>Kalau perhiasanmu berkarat dalam masa garansi, kirim fotonya. Kami kirim yang baru tanpa kamu perlu mengembalikan yang lama.</p>
            </div>
            <div>
              <h3>Dikemas untuk disimpan</h3>
              <p>Setiap pesanan datang dalam pouch kain, supaya rantai tidak kusut di tas kerja.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Cari berdasarkan jenis</h2></div>
        <div className="cats">
          {CAT_LINKS.map((c) => (
            <Link key={c.id} href={`/katalog/${c.id}`}>
              <span>{c.label}</span>
              <Art product={c.art} decorative />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
