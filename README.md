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

- `lib/products.js`: daftar produk, harga, pilihan pengiriman dan cara bayar. Ubah di sini untuk mengganti katalog.
- `components/`: bagian yang dipakai ulang (kartu produk, keranjang, gambar pengganti).
- `app/`: halaman. `/`, `/katalog`, `/katalog/[jenis]`, `/produk/[id]`, `/keranjang`, `/checkout`, `/pesanan`, `/tentang`.

Keranjang disimpan di browser pembeli (localStorage). Belum ada server pesanan, jadi pesanan yang dibuat tidak dikirim ke mana pun.
