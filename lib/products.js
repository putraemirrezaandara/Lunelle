export const PRODUCTS = [
  { id: 'filante', cat: 'anting', v: 'drop', name: 'Filante', kind: 'Anting rantai tipis', price: 69000,
    desc: 'Rantai halus yang jatuh lurus di bawah telinga. Cukup tenang untuk rapat, cukup terlihat saat rambut diikat.' },
  { id: 'torsade', cat: 'anting', v: 'hoop', name: 'Torsade', kind: 'Anting lingkaran pilin', price: 79000,
    desc: 'Lingkaran kecil dengan pilinan lembut. Dipakai sendiri atau dipasangkan dengan stud di lubang kedua.' },
  { id: 'halo', cat: 'anting', v: 'stud', name: 'Halo', kind: 'Anting stud lingkaran', price: 79000,
    desc: 'Stud bundar berbingkai zirkon kecil. Menempel rapat di telinga, tidak tersangkut di hijab atau headset.' },
  { id: 'pleine', cat: 'anting', v: 'hoop', name: 'Pleine', kind: 'Anting hoop', price: 99000,
    desc: 'Hoop polos berukuran sedang. Bentuk paling sederhana di koleksi ini, dan yang paling sering dipakai.' },
  { id: 'goutte', cat: 'kalung', v: 'drop', name: 'Goutte', kind: 'Kalung liontin tetes', price: 89000,
    desc: 'Rantai tipis dengan satu liontin tetes air. Jatuh tepat di tulang selangka, pas di balik kerah kemeja.' },
  { id: 'perle', cat: 'kalung', v: 'pearl', name: 'Perle', kind: 'Kalung choker mutiara', price: 99000,
    desc: 'Choker ramping dengan satu mutiara imitasi. Memberi titik terang di leher tanpa terasa ramai.' },
  { id: 'clavicule', cat: 'kalung', v: 'bar', name: 'Clavicule', kind: 'Kalung rantai klavikula', price: 119000,
    desc: 'Rantai sepanjang tulang selangka dengan liontin kecil. Mudah ditumpuk dengan Goutte untuk tampilan berlapis.' },
  { id: 'fin', cat: 'gelang', v: 'bangle', name: 'Fin', kind: 'Bangle tipis', price: 59000,
    desc: 'Bangle setipis kawat yang hampir tidak terasa di pergelangan. Pakai satu untuk kantor, tiga untuk akhir pekan.' },
  { id: 'ouvert-bangle', cat: 'gelang', v: 'open', name: 'Ouvert', kind: 'Bangle terbuka', price: 99000,
    desc: 'Bangle dengan celah di satu sisi, sehingga ukurannya bisa disesuaikan dan mudah dilepas saat mengetik.' },
  { id: 'torsade-ring', cat: 'cincin', v: 'twist', name: 'Torsade', kind: 'Cincin pilin', price: 59000,
    desc: 'Dua helai logam yang saling melilit. Tipis, sehingga nyaman ditumpuk dengan cincin lain.' },
  { id: 'ouvert-ring', cat: 'cincin', v: 'open', name: 'Ouvert', kind: 'Cincin terbuka', price: 79000,
    desc: 'Cincin dengan celah di bagian depan. Satu ukuran untuk hampir semua jari, tanpa perlu mengukur.' },
  { id: 'brillant', cat: 'cincin', v: 'gem', name: 'Brillant', kind: 'Cincin zirkon', price: 59000,
    desc: 'Cincin ramping dengan satu zirkon kecil. Ukurannya bisa diatur, jadi aman dipesan tanpa mencoba.' },
  { id: 'set-soir', cat: 'set', v: 'set', name: 'Soir', kind: 'Set anting Filante dan kalung Goutte', price: 139000,
    desc: 'Dua barang yang paling sering dipakai bersama, dalam satu kemasan. Lebih hemat Rp19.000 dibanding beli satuan.' },
];

export const CATS = [
  { id: 'semua', label: 'Semua' },
  { id: 'anting', label: 'Anting' },
  { id: 'kalung', label: 'Kalung' },
  { id: 'gelang', label: 'Gelang' },
  { id: 'cincin', label: 'Cincin' },
  { id: 'set', label: 'Set' },
];

// Example rates only. Real rates depend on the courier and the address.
export const SHIPPING = [
  { id: 'reguler', label: 'Reguler', note: 'Tiba 2 sampai 4 hari setelah dikirim', price: 12000 },
  { id: 'kilat', label: 'Kilat', note: 'Tiba 1 sampai 2 hari setelah dikirim', price: 22000 },
];

export const PAYMENTS = [
  { id: 'qris', label: 'QRIS', note: 'Pindai dari aplikasi bank atau e-wallet apa pun' },
  { id: 'va', label: 'Transfer bank', note: 'Nomor virtual account dikirim setelah pesanan dibuat' },
  { id: 'ewallet', label: 'E-wallet', note: 'GoPay, OVO, DANA, atau ShopeePay' },
];

export const MAX_QTY = 20;

// Written by hand so the server and the browser always print the same text.
export const rp = (n) => 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
