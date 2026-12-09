// Product names stay the same in every language; type and description are translated.
export const PRODUCTS = [
  { id: 'filante', cat: 'earrings', v: 'drop', name: 'Filante', price: 69000,
    kind: { en: 'Fine chain earrings', id: 'Anting rantai tipis' },
    desc: {
      en: 'A fine chain that falls straight below the ear. Quiet enough for meetings, visible enough when your hair is tied up.',
      id: 'Rantai halus yang jatuh lurus di bawah telinga. Cukup tenang untuk rapat, cukup terlihat saat rambut diikat.',
    } },
  { id: 'torsade', cat: 'earrings', v: 'hoop', name: 'Torsade', price: 79000,
    kind: { en: 'Twisted hoop earrings', id: 'Anting lingkaran pilin' },
    desc: {
      en: 'Small hoops with a soft twist. Wear them alone or pair them with a stud in a second piercing.',
      id: 'Lingkaran kecil dengan pilinan lembut. Dipakai sendiri atau dipasangkan dengan stud di lubang kedua.',
    } },
  { id: 'halo', cat: 'earrings', v: 'stud', name: 'Halo', price: 79000,
    kind: { en: 'Round stud earrings', id: 'Anting stud lingkaran' },
    desc: {
      en: 'Round studs framed with small zircons. They sit flat against the ear and don’t catch on a hijab or headset.',
      id: 'Stud bundar berbingkai zirkon kecil. Menempel rapat di telinga, tidak tersangkut di hijab atau headset.',
    } },
  { id: 'pleine', cat: 'earrings', v: 'hoop', name: 'Pleine', price: 99000,
    kind: { en: 'Hoop earrings', id: 'Anting hoop' },
    desc: {
      en: 'Plain, medium-sized hoops. The simplest shape in the collection, and the one worn most often.',
      id: 'Hoop polos berukuran sedang. Bentuk paling sederhana di koleksi ini, dan yang paling sering dipakai.',
    } },
  { id: 'goutte', cat: 'necklaces', v: 'drop', name: 'Goutte', price: 89000,
    kind: { en: 'Teardrop pendant necklace', id: 'Kalung liontin tetes' },
    desc: {
      en: 'A fine chain with a single teardrop pendant. It falls right at the collarbone, just under a shirt collar.',
      id: 'Rantai tipis dengan satu liontin tetes air. Jatuh tepat di tulang selangka, pas di balik kerah kemeja.',
    } },
  { id: 'perle', cat: 'necklaces', v: 'pearl', name: 'Perle', price: 99000,
    kind: { en: 'Pearl choker', id: 'Kalung choker mutiara' },
    desc: {
      en: 'A slim choker with one faux pearl. A point of light at the neck without feeling busy.',
      id: 'Choker ramping dengan satu mutiara imitasi. Memberi titik terang di leher tanpa terasa ramai.',
    } },
  { id: 'clavicule', cat: 'necklaces', v: 'bar', name: 'Clavicule', price: 119000,
    kind: { en: 'Collarbone chain necklace', id: 'Kalung rantai klavikula' },
    desc: {
      en: 'A collarbone-length chain with a small pendant. Easy to layer with Goutte.',
      id: 'Rantai sepanjang tulang selangka dengan liontin kecil. Mudah ditumpuk dengan Goutte untuk tampilan berlapis.',
    } },
  { id: 'fin', cat: 'bracelets', v: 'bangle', name: 'Fin', price: 59000,
    kind: { en: 'Thin bangle', id: 'Bangle tipis' },
    desc: {
      en: 'A wire-thin bangle you barely feel on the wrist. Wear one to the office, three on the weekend.',
      id: 'Bangle setipis kawat yang hampir tidak terasa di pergelangan. Pakai satu untuk kantor, tiga untuk akhir pekan.',
    } },
  { id: 'ouvert-bangle', cat: 'bracelets', v: 'open', name: 'Ouvert', price: 99000,
    kind: { en: 'Open bangle', id: 'Bangle terbuka' },
    desc: {
      en: 'A bangle with a gap on one side, so it adjusts to your wrist and slips off easily when you type.',
      id: 'Bangle dengan celah di satu sisi, sehingga ukurannya bisa disesuaikan dan mudah dilepas saat mengetik.',
    } },
  { id: 'torsade-ring', cat: 'rings', v: 'twist', name: 'Torsade', price: 59000,
    kind: { en: 'Twisted ring', id: 'Cincin pilin' },
    desc: {
      en: 'Two strands of metal wound together. Thin enough to stack comfortably with other rings.',
      id: 'Dua helai logam yang saling melilit. Tipis, sehingga nyaman ditumpuk dengan cincin lain.',
    } },
  { id: 'ouvert-ring', cat: 'rings', v: 'open', name: 'Ouvert', price: 79000,
    kind: { en: 'Open ring', id: 'Cincin terbuka' },
    desc: {
      en: 'A ring with a gap at the front. One size fits almost every finger, no measuring needed.',
      id: 'Cincin dengan celah di bagian depan. Satu ukuran untuk hampir semua jari, tanpa perlu mengukur.',
    } },
  { id: 'brillant', cat: 'rings', v: 'gem', name: 'Brillant', price: 59000,
    kind: { en: 'Zircon ring', id: 'Cincin zirkon' },
    desc: {
      en: 'A slim ring with one small zircon. It’s adjustable, so it’s safe to order without trying it on.',
      id: 'Cincin ramping dengan satu zirkon kecil. Ukurannya bisa diatur, jadi aman dipesan tanpa mencoba.',
    } },
  { id: 'set-soir', cat: 'sets', v: 'set', name: 'Soir', price: 139000,
    kind: { en: 'Filante earrings and Goutte necklace set', id: 'Set anting Filante dan kalung Goutte' },
    desc: {
      en: 'The two pieces worn together most often, in one package. Rp19,000 less than buying them separately.',
      id: 'Dua barang yang paling sering dipakai bersama, dalam satu kemasan. Lebih hemat Rp19.000 dibanding beli satuan.',
    } },
];

export const CATS = [
  { id: 'all', label: { en: 'All', id: 'Semua' } },
  { id: 'earrings', label: { en: 'Earrings', id: 'Anting' } },
  { id: 'necklaces', label: { en: 'Necklaces', id: 'Kalung' } },
  { id: 'bracelets', label: { en: 'Bracelets', id: 'Gelang' } },
  { id: 'rings', label: { en: 'Rings', id: 'Cincin' } },
  { id: 'sets', label: { en: 'Sets', id: 'Set' } },
];

// Couriers and example rates. Real rates depend on the courier and the address.
export const SHIPPING = [
  { id: 'jne-reg', courier: 'JNE', price: 12000, label: { en: 'JNE REG', id: 'JNE REG' },
    note: { en: 'Arrives 2 to 4 days after dispatch', id: 'Tiba 2 sampai 4 hari setelah dikirim' } },
  { id: 'jne-yes', courier: 'JNE', price: 22000, label: { en: 'JNE YES', id: 'JNE YES' },
    note: { en: 'Arrives the day after dispatch', id: 'Tiba sehari setelah dikirim' } },
  { id: 'jnt-ez', courier: 'J&T', price: 11000, label: { en: 'J&T EZ', id: 'J&T EZ' },
    note: { en: 'Arrives 2 to 4 days after dispatch', id: 'Tiba 2 sampai 4 hari setelah dikirim' } },
];
export const shippingById = (id) => SHIPPING.find((s) => s.id === id);

export const PAYMENTS = [
  { id: 'qris', label: { en: 'QRIS', id: 'QRIS' },
    note: { en: 'Scan from any bank or e-wallet app', id: 'Pindai dari aplikasi bank atau e-wallet apa pun' } },
  { id: 'va', label: { en: 'Bank transfer', id: 'Transfer bank' },
    note: { en: 'A virtual account number is sent after you place the order', id: 'Nomor virtual account dikirim setelah pesanan dibuat' } },
  { id: 'ewallet', label: { en: 'E-wallet', id: 'E-wallet' },
    note: { en: 'GoPay, OVO, DANA or ShopeePay', id: 'GoPay, OVO, DANA, atau ShopeePay' } },
];

export const MAX_QTY = 20;

// Written by hand so the server and the browser always print the same text.
export const rp = (n, lang = 'en') => 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'id' ? '.' : ',');

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
