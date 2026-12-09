export const metadata = {
  title: 'Cerita dan garansi',
  description: 'Kenapa Lunelle memakai stainless steel, cara kami menguji setiap desain, dan syarat garansi ganti baru.',
};

export default function Page() {
  return (
    <div className="wrap page">
      <h1 className="page-title">Cerita dan garansi</h1>
      <div className="about">
        <div>
          <p className="lede">
            Lunelle berasal dari kata lune, bulan dalam bahasa Prancis. Bulan yang kecil, yang ikut pulang
            bersamamu setelah hari kerja selesai.
          </p>
        </div>
        <div>
          <section>
            <h2>Kenapa stainless steel</h2>
            <p>Hari kerja itu panjang: wudu, keringat di jalan, AC kantor, lalu makan malam. Kami memilih stainless steel karena tahan terhadap semua itu, dan harganya membuat kamu tidak perlu takut memakainya setiap hari.</p>
          </section>
          <section>
            <h2>Cara kami menguji</h2>
            <p>Sebelum sebuah desain masuk katalog, kami merendamnya di air dan memakainya sendiri selama dua minggu, termasuk saat mandi dan berolahraga. Desain yang berubah warna tidak kami jual.</p>
          </section>
          <section>
            <h2>Garansi ganti baru</h2>
            <p>Kalau perhiasanmu berkarat dalam masa garansi, kirim foto dan nomor pesananmu lewat WhatsApp. Kami kirim pengganti yang sama, dan ongkos kirimnya kami tanggung.</p>
            <p>Garansi tidak berlaku untuk rantai yang putus karena tertarik atau barang yang hilang.</p>
          </section>
          <section>
            <h2>Cara merawat</h2>
            <ul>
              <li>Lap dengan kain kering setelah terkena keringat atau air laut.</li>
              <li>Pakai parfum dan losion dulu, perhiasan belakangan.</li>
              <li>Simpan di pouch-nya supaya rantai tidak kusut.</li>
            </ul>
          </section>
          <section>
            <h2>Tentang pre-order</h2>
            <p>Kami menyiapkan barang setelah pesananmu masuk. Karena itu pengiriman butuh 5 sampai 7 hari kerja setelah pembayaran, dan kamu mendapat kabar lewat WhatsApp begitu paket berangkat.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
