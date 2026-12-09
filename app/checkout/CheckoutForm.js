'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart, useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { PAYMENTS, SHIPPING, rp } from '@/lib/products';

export const ORDER_KEY = 'lunelle-order';

const FIELDS = [
  { name: 'nama', label: 'Nama penerima', ac: 'name', error: 'Isi nama penerima paket.' },
  { name: 'hp', label: 'Nomor WhatsApp', type: 'tel', ac: 'tel', mode: 'tel', pattern: /^[0-9+ ]{9,16}$/,
    error: 'Isi nomor WhatsApp yang aktif, 9 sampai 16 angka.' },
  { name: 'alamat', label: 'Alamat lengkap', area: true, full: true, ac: 'street-address',
    error: 'Isi alamat lengkap: jalan, nomor rumah, RT/RW, kecamatan.' },
  { name: 'kota', label: 'Kota atau kabupaten', ac: 'address-level2', error: 'Isi kota atau kabupaten tujuan.' },
  { name: 'kodepos', label: 'Kode pos', mode: 'numeric', ac: 'postal-code', pattern: /^[0-9]{5}$/,
    error: 'Kode pos terdiri dari 5 angka.' },
];

const valid = (f, value) => {
  const v = value.trim();
  return v !== '' && (!f.pattern || f.pattern.test(v));
};

function orderNumber() {
  const d = new Date();
  const two = (n) => String(n).padStart(2, '0');
  return `LN-${String(d.getFullYear()).slice(2)}${two(d.getMonth() + 1)}${two(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function CheckoutForm() {
  const router = useRouter();
  const { lines, total, count, clear } = useCart();
  const hydrated = useHydrated();
  const [errors, setErrors] = useState({});
  const [ship, setShip] = useState(SHIPPING[0].id);
  const [placed, setPlaced] = useState(false);

  if (!hydrated || placed) return <div className="wrap page" aria-busy="true" />;
  if (!lines.length) {
    return (
      <Empty title="Keranjangmu masih kosong">
        Pilih perhiasan dari katalog, lalu kembali ke sini untuk menyelesaikan pesanan.
      </Empty>
    );
  }

  const shipPrice = SHIPPING.find((s) => s.id === ship).price;
  const check = (f, value) => setErrors((e) => ({ ...e, [f.name]: valid(f, value) ? '' : f.error }));

  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = {};
    for (const f of FIELDS) next[f.name] = valid(f, form.elements[f.name].value) ? '' : f.error;
    setErrors(next);
    const firstBad = FIELDS.find((f) => next[f.name]);
    if (firstBad) { form.elements[firstBad.name].focus(); return; }

    const order = {
      no: orderNumber(),
      nama: form.elements.nama.value.trim(),
      kota: form.elements.kota.value.trim(),
      bayar: PAYMENTS.find((m) => m.id === form.elements.bayar.value).label,
      total: total + shipPrice,
      barang: count,
    };
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    setPlaced(true);
    clear();
    router.push('/pesanan');
  }

  return (
    <div className="wrap page">
      <Link className="back" href="/keranjang">Kembali ke keranjang</Link>
      <h1 className="page-title">Pembayaran</h1>
      <form className="cart" onSubmit={submit} noValidate>
        <div>
          <fieldset>
            <legend>Alamat pengiriman</legend>
            <div className="fields">
              {FIELDS.map((f) => {
                const bad = Boolean(errors[f.name]);
                const shared = {
                  id: f.name,
                  name: f.name,
                  required: true,
                  autoComplete: f.ac,
                  'aria-invalid': bad,
                  'aria-describedby': `${f.name}-msg`,
                  onBlur: (e) => check(f, e.target.value),
                };
                return (
                  <div key={f.name} className={`field${f.full ? ' full' : ''}${bad ? ' bad' : ''}`}>
                    <label htmlFor={f.name}>{f.label}</label>
                    {f.area
                      ? <textarea rows={3} {...shared} />
                      : <input type={f.type || 'text'} inputMode={f.mode || 'text'} {...shared} />}
                    <span className="msg" id={`${f.name}-msg`}>{errors[f.name]}</span>
                  </div>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>Pengiriman</legend>
            <div className="choices">
              {SHIPPING.map((s) => (
                <label className="choice" key={s.id}>
                  <input type="radio" name="kirim" value={s.id} checked={ship === s.id} onChange={() => setShip(s.id)} />
                  <span>{s.label}<small>{s.note}</small></span>
                  <strong>{rp(s.price)}</strong>
                </label>
              ))}
            </div>
            <p className="hint">Tarif di atas adalah contoh. Tarif asli mengikuti kurir dan alamat tujuan.</p>
          </fieldset>
          <fieldset>
            <legend>Cara bayar</legend>
            <div className="choices">
              {PAYMENTS.map((m, i) => (
                <label className="choice" key={m.id}>
                  <input type="radio" name="bayar" value={m.id} defaultChecked={i === 0} />
                  <span>{m.label}<small>{m.note}</small></span>
                  <span />
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="summary">
          <h2>Pesananmu</h2>
          <ul className="mini">
            {lines.map(({ p, qty }) => (
              <li key={p.id}>
                <span>{qty} &times; {p.name}, {p.kind.toLowerCase()}</span>
                <span>{rp(p.price * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="rows">
            <div><span>Subtotal</span><span>{rp(total)}</span></div>
            <div><span>Ongkos kirim</span><span>{rp(shipPrice)}</span></div>
            <div className="total"><span>Total</span><span>{rp(total + shipPrice)}</span></div>
          </div>
          <button className="btn wide" type="submit">Buat pesanan</button>
        </aside>
      </form>
    </div>
  );
}
