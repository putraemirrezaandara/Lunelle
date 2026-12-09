export const LOCALES = ['en', 'id'];
export const DEFAULT_LOCALE = 'en';
export const isLocale = (v) => LOCALES.includes(v);

/** The address of a page in a language. English, the default, has no prefix. */
export const href = (lang, path = '/') => (lang === DEFAULT_LOCALE ? path : path === '/' ? `/${lang}` : `/${lang}${path}`);

/** The same page in the other language, from the address shown in the browser. */
export function swapLang(pathname, to) {
  const bare = pathname === '/id' ? '/' : pathname.startsWith('/id/') ? pathname.slice(3) : pathname;
  return href(to, bare);
}

const en = {
  htmlLang: 'en',
  notice: 'This is a design prototype. Payments are not active yet and product photos are placeholders.',
  metaTitle: 'Lunelle, everyday jewelry for work and after',
  metaDesc: 'Lunelle stainless steel jewelry, made to wear from office hours into the evening. Tested before it is sold, and replaced if it rusts.',
  home: 'Lunelle, go to the home page',
  nav: { label: 'Main', shop: 'Shop', about: 'Story and warranty', cart: 'Cart' },
  langSwitch: { label: 'Language', en: 'English', id: 'Bahasa Indonesia' },

  hero: {
    title: 'Worn in the morning, still right at night.',
    body: 'Stainless steel jewelry for long working days. Light on the ears, neat under a shirt collar, and still fitting when plans run past five.',
    shop: 'Browse the shop',
    warranty: 'Read the warranty',
  },
  day: {
    title: 'One piece, all day',
    phases: ['Morning meeting', 'Lunch', 'Leaving the office', 'Dinner', 'Heading home'],
  },
  picks: { title: 'Worn most often', all: (n) => `See all ${n} products` },
  promises: {
    title: 'Three things we promise',
    items: [
      ['Tested before it is sold', 'We soak and wear every design ourselves for two weeks. Anything that changes color stays out of the shop.'],
      ['Replaced if it rusts', 'If your jewelry rusts during the warranty, send us a photo. We send a new one, and you don’t need to return the old one.'],
      ['Packed to be kept', 'Every order comes in a cloth pouch, so chains don’t tangle in your work bag.'],
    ],
  },
  byType: 'Shop by type',

  shop: { title: 'Shop', filter: 'Filter by type', metaCat: (label) => `${label}` },
  product: {
    back: 'Back to the shop',
    photoSoon: 'Product photo coming soon',
    add: 'Add to cart',
    added: (n, name) => `${n} ${name} added to your cart`,
    facts: {
      material: ['Material', 'Stainless steel, silver tone'],
      size: ['Size', 'Adjustable', 'One size'],
      shipping: ['Shipping', 'Pre-order, ships 5 to 7 working days after payment'],
      warranty: ['Warranty', 'Replaced if it rusts.', 'Read the terms'],
    },
  },
  art: (kind, name) => `Placeholder drawing of the ${name} ${kind.toLowerCase()}`,
  qty: { less: (name) => `Decrease quantity of ${name}`, more: (name) => `Increase quantity of ${name}`, label: 'Quantity' },

  cart: {
    title: 'Cart',
    emptyTitle: 'Your cart is empty',
    emptyBody: 'Pick something from the shop, then come back here to finish your order.',
    browse: 'Browse the shop',
    remove: 'Remove',
    removed: 'Item removed from your cart',
    summary: 'Summary',
    subtotalItems: (n) => `Subtotal (${n} ${n === 1 ? 'item' : 'items'})`,
    shipping: 'Shipping',
    shippingLater: 'Calculated at the next step',
    next: 'Continue to payment',
  },
  checkout: {
    back: 'Back to cart',
    title: 'Payment',
    address: 'Delivery address',
    fields: {
      nama: ['Recipient name', 'Enter the recipient’s name.'],
      hp: ['WhatsApp number', 'Enter an active WhatsApp number, 9 to 16 digits.'],
      alamat: ['Full address', 'Enter the full address: street, house number, RT/RW, district.'],
      kota: ['City or regency', 'Enter the destination city or regency.'],
      kodepos: ['Postal code', 'Postal codes have 5 digits.'],
    },
    shipping: 'Shipping',
    shippingHint: 'These rates are examples. Real rates depend on the courier and the address.',
    payment: 'Payment method',
    yourOrder: 'Your order',
    subtotal: 'Subtotal',
    total: 'Total',
    place: 'Place order',
  },
  order: {
    title: (name) => `Order placed, ${name}.`,
    body: 'Keep your order number. Payment details and shipping updates are sent by WhatsApp.',
    number: 'Order number',
    items: 'Items',
    shipTo: 'Shipping to',
    payment: 'Payment method',
    prototype: 'This is a prototype, so no real charge was made.',
    back: 'Back to the shop',
    metaTitle: 'Order placed',
    noneTitle: 'No order yet',
    noneBody: 'Orders you place appear here. Start from the shop to place your first one.',
  },
  about: {
    title: 'Story and warranty',
    metaDesc: 'Why Lunelle uses stainless steel, how we test every design, and the terms of our replacement warranty.',
    lede: 'Lunelle comes from lune, the French word for moon. A small moon that comes home with you when the working day is over.',
    sections: [
      ['Why stainless steel', ['A working day is long: wudu, sweat on the commute, office air conditioning, then dinner. We chose stainless steel because it holds up to all of that, and its price means you don’t have to worry about wearing it every day.']],
      ['How we test', ['Before a design goes into the shop, we soak it in water and wear it ourselves for two weeks, including in the shower and at the gym. Designs that change color are not sold.']],
      ['Replacement warranty', ['If your jewelry rusts during the warranty period, send a photo and your order number on WhatsApp. We send the same piece as a replacement and cover the shipping.', 'The warranty does not cover chains that break from being pulled, or lost items.']],
    ],
    careTitle: 'Care',
    care: ['Wipe with a dry cloth after contact with sweat or seawater.', 'Put on perfume and lotion first, jewelry last.', 'Store it in its pouch so chains don’t tangle.'],
    preorderTitle: 'About pre-order',
    preorder: 'We prepare your items after your order comes in. That is why shipping takes 5 to 7 working days after payment, and you get a WhatsApp message as soon as the parcel leaves.',
  },
  foot: {
    tagline: 'Everyday jewelry for women with long days.',
    shop: 'Shop',
    all: 'All products',
    cart: 'Cart',
    care: 'Warranty and care',
    marketplaces: 'Coming to marketplaces',
    social: 'Coming to social media',
  },
  notFound: {
    title: 'This page doesn’t exist',
    body: 'The address may be mistyped, or the product is no longer sold.',
  },
};

const id = {
  htmlLang: 'id',
  notice: 'Ini prototipe desain. Pembayaran belum aktif dan foto produk masih berupa gambar pengganti.',
  metaTitle: 'Lunelle, perhiasan harian untuk kantor dan sesudahnya',
  metaDesc: 'Perhiasan stainless steel Lunelle untuk dipakai dari jam kerja sampai malam. Diuji sebelum dijual dan bergaransi ganti baru jika berkarat.',
  home: 'Lunelle, ke beranda',
  nav: { label: 'Utama', shop: 'Katalog', about: 'Cerita dan garansi', cart: 'Keranjang' },
  langSwitch: { label: 'Bahasa', en: 'English', id: 'Bahasa Indonesia' },

  hero: {
    title: 'Dipakai pagi, masih bagus sampai malam.',
    body: 'Perhiasan stainless steel untuk hari kerja yang panjang. Ringan di telinga, rapi di balik kemeja, dan tetap pantas saat rencana berlanjut setelah jam lima.',
    shop: 'Lihat katalog',
    warranty: 'Baca garansinya',
  },
  day: {
    title: 'Satu perhiasan, sepanjang hari',
    phases: ['Rapat pagi', 'Makan siang', 'Pulang kantor', 'Makan malam', 'Jalan pulang'],
  },
  picks: { title: 'Yang paling sering dipakai', all: (n) => `Lihat semua ${n} produk` },
  promises: {
    title: 'Tiga hal yang kami janjikan',
    items: [
      ['Diuji sebelum dijual', 'Setiap desain kami rendam dan pakai sendiri selama dua minggu. Yang berubah warna tidak masuk katalog.'],
      ['Diganti kalau berkarat', 'Kalau perhiasanmu berkarat dalam masa garansi, kirim fotonya. Kami kirim yang baru tanpa kamu perlu mengembalikan yang lama.'],
      ['Dikemas untuk disimpan', 'Setiap pesanan datang dalam pouch kain, supaya rantai tidak kusut di tas kerja.'],
    ],
  },
  byType: 'Cari berdasarkan jenis',

  shop: { title: 'Katalog', filter: 'Saring berdasarkan jenis', metaCat: (label) => `Katalog ${label.toLowerCase()}` },
  product: {
    back: 'Kembali ke katalog',
    photoSoon: 'Foto produk menyusul',
    add: 'Masukkan ke keranjang',
    added: (n, name) => `${n} ${name} masuk ke keranjang`,
    facts: {
      material: ['Bahan', 'Stainless steel, warna perak'],
      size: ['Ukuran', 'Bisa disesuaikan', 'Satu ukuran'],
      shipping: ['Pengiriman', 'Pre-order, dikirim 5 sampai 7 hari kerja setelah pembayaran'],
      warranty: ['Garansi', 'Ganti baru jika berkarat.', 'Baca syaratnya'],
    },
  },
  art: (kind, name) => `Gambar pengganti untuk ${kind} ${name}`,
  qty: { less: (name) => `Kurangi jumlah ${name}`, more: (name) => `Tambah jumlah ${name}`, label: 'Jumlah' },

  cart: {
    title: 'Keranjang',
    emptyTitle: 'Keranjangmu masih kosong',
    emptyBody: 'Pilih perhiasan dari katalog, lalu kembali ke sini untuk menyelesaikan pesanan.',
    browse: 'Lihat katalog',
    remove: 'Hapus',
    removed: 'Barang dihapus dari keranjang',
    summary: 'Ringkasan',
    subtotalItems: (n) => `Subtotal (${n} barang)`,
    shipping: 'Ongkos kirim',
    shippingLater: 'Dihitung di langkah berikutnya',
    next: 'Lanjut ke pembayaran',
  },
  checkout: {
    back: 'Kembali ke keranjang',
    title: 'Pembayaran',
    address: 'Alamat pengiriman',
    fields: {
      nama: ['Nama penerima', 'Isi nama penerima paket.'],
      hp: ['Nomor WhatsApp', 'Isi nomor WhatsApp yang aktif, 9 sampai 16 angka.'],
      alamat: ['Alamat lengkap', 'Isi alamat lengkap: jalan, nomor rumah, RT/RW, kecamatan.'],
      kota: ['Kota atau kabupaten', 'Isi kota atau kabupaten tujuan.'],
      kodepos: ['Kode pos', 'Kode pos terdiri dari 5 angka.'],
    },
    shipping: 'Pengiriman',
    shippingHint: 'Tarif di atas adalah contoh. Tarif asli mengikuti kurir dan alamat tujuan.',
    payment: 'Cara bayar',
    yourOrder: 'Pesananmu',
    subtotal: 'Subtotal',
    total: 'Total',
    place: 'Buat pesanan',
  },
  order: {
    title: (name) => `Pesanan dibuat, ${name}.`,
    body: 'Simpan nomor pesananmu. Rincian pembayaran dan kabar pengiriman dikirim lewat WhatsApp.',
    number: 'Nomor pesanan',
    items: 'Jumlah barang',
    shipTo: 'Dikirim ke',
    payment: 'Cara bayar',
    prototype: 'Ini prototipe, jadi tidak ada tagihan yang benar-benar dibuat.',
    back: 'Kembali ke katalog',
    metaTitle: 'Pesanan dibuat',
    noneTitle: 'Belum ada pesanan',
    noneBody: 'Pesanan yang baru dibuat muncul di sini. Mulai dari katalog untuk membuat pesanan pertamamu.',
  },
  about: {
    title: 'Cerita dan garansi',
    metaDesc: 'Kenapa Lunelle memakai stainless steel, cara kami menguji setiap desain, dan syarat garansi ganti baru.',
    lede: 'Lunelle berasal dari kata lune, bulan dalam bahasa Prancis. Bulan yang kecil, yang ikut pulang bersamamu setelah hari kerja selesai.',
    sections: [
      ['Kenapa stainless steel', ['Hari kerja itu panjang: wudu, keringat di jalan, AC kantor, lalu makan malam. Kami memilih stainless steel karena tahan terhadap semua itu, dan harganya membuat kamu tidak perlu takut memakainya setiap hari.']],
      ['Cara kami menguji', ['Sebelum sebuah desain masuk katalog, kami merendamnya di air dan memakainya sendiri selama dua minggu, termasuk saat mandi dan berolahraga. Desain yang berubah warna tidak kami jual.']],
      ['Garansi ganti baru', ['Kalau perhiasanmu berkarat dalam masa garansi, kirim foto dan nomor pesananmu lewat WhatsApp. Kami kirim pengganti yang sama, dan ongkos kirimnya kami tanggung.', 'Garansi tidak berlaku untuk rantai yang putus karena tertarik atau barang yang hilang.']],
    ],
    careTitle: 'Cara merawat',
    care: ['Lap dengan kain kering setelah terkena keringat atau air laut.', 'Pakai parfum dan losion dulu, perhiasan belakangan.', 'Simpan di pouch-nya supaya rantai tidak kusut.'],
    preorderTitle: 'Tentang pre-order',
    preorder: 'Kami menyiapkan barang setelah pesananmu masuk. Karena itu pengiriman butuh 5 sampai 7 hari kerja setelah pembayaran, dan kamu mendapat kabar lewat WhatsApp begitu paket berangkat.',
  },
  foot: {
    tagline: 'Perhiasan harian untuk perempuan yang harinya panjang.',
    shop: 'Belanja',
    all: 'Semua produk',
    cart: 'Keranjang',
    care: 'Garansi dan perawatan',
    marketplaces: 'Segera di marketplace',
    social: 'Segera di media sosial',
  },
  notFound: {
    title: 'Halaman ini tidak ada',
    body: 'Alamatnya mungkin salah ketik, atau produknya sudah tidak dijual.',
  },
};

const DICTS = { en, id };
export const dict = (lang) => DICTS[lang] || DICTS[DEFAULT_LOCALE];
