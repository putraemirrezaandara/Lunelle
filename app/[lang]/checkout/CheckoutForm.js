'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart, useHydrated } from '@/components/CartProvider';
import Empty from '@/components/Empty';
import { useLang } from '@/components/LangProvider';
import { ORDER_KEY } from '@/lib/order';
import { PAYMENTS, SHIPPING, rp } from '@/lib/products';
import { saveOrder } from '@/lib/store';
import { useUser } from '@/lib/useStore';
import { RULES } from '@/lib/validate';

const FIELDS = [
  { name: 'nama', ac: 'name' },
  { name: 'hp', type: 'tel', ac: 'tel', mode: 'tel', pattern: { test: RULES.hp } },
  { name: 'alamat', area: true, full: true, ac: 'street-address' },
  { name: 'kota', ac: 'address-level2' },
  { name: 'kodepos', mode: 'numeric', ac: 'postal-code', pattern: /^[0-9]{5}$/ },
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
  const { lines, total, clear } = useCart();
  const { lang, t, to } = useLang();
  const c = t.checkout;
  const hydrated = useHydrated();
  const user = useUser();
  const [errors, setErrors] = useState({});
  const [ship, setShip] = useState(SHIPPING[0].id);
  const [placed, setPlaced] = useState(false);

  if (!hydrated || placed) return <div className="wrap page" aria-busy="true" />;
  if (!lines.length) return <Empty title={t.cart.emptyTitle}>{t.cart.emptyBody}</Empty>;

  const shipPrice = SHIPPING.find((s) => s.id === ship).price;
  const errorFor = (f, value) => (valid(f, value) ? '' : c.fields[f.name][1]);

  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = {};
    for (const f of FIELDS) next[f.name] = errorFor(f, form.elements[f.name].value);
    setErrors(next);
    const firstBad = FIELDS.find((f) => next[f.name]);
    if (firstBad) { form.elements[firstBad.name].focus(); return; }

    const value = (n) => form.elements[n].value.trim();
    const order = {
      no: orderNumber(),
      email: user ? user.email : null,
      createdAt: Date.now(),
      lines: lines.map(({ p, qty }) => ({ id: p.id, qty, price: p.price })),
      address: { nama: value('nama'), hp: value('hp'), alamat: value('alamat'), kota: value('kota'), kodepos: value('kodepos') },
      ship,
      shipPrice,
      payment: form.elements.bayar.value,
      subtotal: total,
      total: total + shipPrice,
    };
    saveOrder(order);
    sessionStorage.setItem(ORDER_KEY, order.no);
    setPlaced(true);
    clear();
    router.push(to('/order'));
  }

  return (
    <div className="wrap page">
      <Link className="back" href={to('/cart')}>{c.back}</Link>
      <h1 className="page-title">{c.title}</h1>
      <form className="cart" onSubmit={submit} noValidate>
        <div>
          <p className="who">
            {user
              ? c.asUser(user.name)
              : <>{c.guest} <Link href={`${to('/login')}?next=${encodeURIComponent(to('/checkout'))}`}>{c.guestLogin}</Link></>}
          </p>
          <fieldset>
            <legend>{c.address}</legend>
            <div className="fields">
              {FIELDS.map((f) => {
                const bad = Boolean(errors[f.name]);
                const shared = {
                  id: f.name,
                  name: f.name,
                  required: true,
                  autoComplete: f.ac,
                  defaultValue: user ? { nama: user.name, hp: user.hp }[f.name] : undefined,
                  'aria-invalid': bad,
                  'aria-describedby': `${f.name}-msg`,
                  onBlur: (e) => {
                    const msg = errorFor(f, e.target.value);
                    setErrors((prev) => ({ ...prev, [f.name]: msg }));
                  },
                };
                return (
                  <div key={f.name} className={`field${f.full ? ' full' : ''}${bad ? ' bad' : ''}`}>
                    <label htmlFor={f.name}>{c.fields[f.name][0]}</label>
                    {f.area
                      ? <textarea rows={3} {...shared} />
                      : <input type={f.type || 'text'} inputMode={f.mode || 'text'} {...shared} />}
                    <span className="msg" id={`${f.name}-msg`}>{errors[f.name] && c.fields[f.name][1]}</span>
                  </div>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>{c.shipping}</legend>
            <div className="choices">
              {SHIPPING.map((s) => (
                <label className="choice" key={s.id}>
                  <input type="radio" name="kirim" value={s.id} checked={ship === s.id} onChange={() => setShip(s.id)} />
                  <span>{s.label[lang]}<small>{s.note[lang]}</small></span>
                  <strong>{rp(s.price, lang)}</strong>
                </label>
              ))}
            </div>
            <p className="hint">{c.shippingHint}</p>
          </fieldset>
          <fieldset>
            <legend>{c.payment}</legend>
            <div className="choices">
              {PAYMENTS.map((m, i) => (
                <label className="choice" key={m.id}>
                  <input type="radio" name="bayar" value={m.id} defaultChecked={i === 0} />
                  <span>{m.label[lang]}<small>{m.note[lang]}</small></span>
                  <span />
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="summary">
          <h2>{c.yourOrder}</h2>
          <ul className="mini">
            {lines.map(({ p, qty }) => (
              <li key={p.id}>
                <span>{qty} &times; {p.name}, {p.kind[lang].toLowerCase()}</span>
                <span>{rp(p.price * qty, lang)}</span>
              </li>
            ))}
          </ul>
          <div className="rows">
            <div><span>{c.subtotal}</span><span>{rp(total, lang)}</span></div>
            <div><span>{t.cart.shipping}</span><span>{rp(shipPrice, lang)}</span></div>
            <div className="total"><span>{c.total}</span><span>{rp(total + shipPrice, lang)}</span></div>
          </div>
          <button className="btn wide" type="submit">{c.place}</button>
        </aside>
      </form>
    </div>
  );
}
