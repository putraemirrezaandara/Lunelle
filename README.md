# Lunelle

Toko online untuk Lunelle, brand perhiasan stainless steel untuk perempuan kantoran. Dibangun dengan Next.js (App Router).

Ini masih prototipe: pembayaran belum aktif, tarif ongkos kirim adalah contoh, dan foto produk masih berupa gambar garis pengganti.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Isi

- `lib/products.js`: daftar produk, harga, pilihan pengiriman dan cara bayar, dalam bahasa Inggris dan Indonesia. Ubah di sini untuk mengganti katalog.
- `lib/i18n.js`: semua teks website dalam dua bahasa.
- `components/`: bagian yang dipakai ulang (kartu produk, keranjang, gambar pengganti).
- `app/[lang]/`: halaman. `/`, `/shop`, `/shop/[jenis]`, `/product/[id]`, `/cart`, `/checkout`, `/order`, `/about`, `/login`, `/register`, `/account`, `/track`, `/orders/[nomor]`.
- `proxy.js`: mengatur bahasa di alamat.
- `lib/store.js`: akun dan pesanan. Untuk sekarang disimpan di browser; ganti isi file ini untuk menyambung ke database sungguhan (misalnya Supabase).
- `lib/tracking.js`: status pengiriman. Untuk sekarang disimulasikan; ganti `timeline()` dengan data dari API pelacakan JNE / J&T.

## Akun dan pelacakan (prototipe)

- Akun dan pesanan hanya tersimpan di browser yang dipakai. Kata sandi disimpan dalam bentuk hash, bukan teks asli, tapi ini tetap bukan sistem login yang aman untuk toko sungguhan.
- Pesanan tamu otomatis masuk ke akun yang didaftarkan dengan nomor WhatsApp yang sama.
- Pembeli tanpa akun bisa melacak di `/track` dengan nomor pesanan dan nomor WhatsApp.
- Status pengiriman maju sendiri setiap 2 menit, supaya seluruh alurnya bisa dicoba. Nomor resi adalah contoh.

## Bahasa

Bahasa Inggris adalah bahasa utama dan memakai alamat tanpa awalan (`/shop`). Bahasa Indonesia memakai awalan `/id` (`/id/shop`). Tombol EN / ID di header membuka halaman yang sama dalam bahasa lain.

Keranjang disimpan di browser pembeli (localStorage). Belum ada server pesanan, jadi pesanan yang dibuat tidak dikirim ke mana pun.
