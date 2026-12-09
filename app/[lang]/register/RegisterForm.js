'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import Field from '@/components/Field';
import { useLang } from '@/components/LangProvider';
import { register } from '@/lib/store';
import { RULES, checkForm, safeNext } from '@/lib/validate';

const NAMES = ['name', 'email', 'hp', 'password'];

export default function RegisterForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get('next'));
  const { t, to } = useLang();
  const { toast } = useCart();
  const a = t.auth;
  const [errors, setErrors] = useState({});
  const [taken, setTaken] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = checkForm(form, NAMES);
    setErrors(found);
    const firstBad = NAMES.find((n) => found[n]);
    if (firstBad) { form.elements[firstBad].focus(); return; }
    setBusy(true);
    const res = await register({
      name: form.elements.name.value,
      email: form.elements.email.value,
      hp: form.elements.hp.value,
      password: form.elements.password.value,
    });
    setBusy(false);
    if (res.error) { setTaken(true); return; }
    toast(a.welcome(res.user.name.split(' ')[0]));
    router.push(next || to('/account'));
  }

  const blur = (n) => (e) => setErrors((prev) => ({ ...prev, [n]: !RULES[n](e.target.value) }));
  const loginHref = to('/login') + (next ? `?next=${encodeURIComponent(next)}` : '');
  const f = a.fields;

  return (
    <div className="wrap page auth">
      <h1 className="page-title">{a.registerTitle}</h1>
      <p className="intro">{a.registerIntro}</p>
      <form className="stack" onSubmit={submit} noValidate>
        {taken && (
          <p className="form-error" role="alert">{a.taken} <Link href={loginHref}>{a.takenLogin}</Link></p>
        )}
        <Field name="name" ac="name" label={f.name[0]} error={errors.name && f.name[1]} onBlur={blur('name')} />
        <Field name="email" type="email" ac="email" mode="email" label={f.email[0]}
          error={errors.email && f.email[1]} onBlur={blur('email')} />
        <Field name="hp" type="tel" ac="tel" mode="tel" label={f.hp[0]} error={errors.hp && f.hp[1]} onBlur={blur('hp')} />
        <Field name="password" type="password" ac="new-password" label={f.password[0]}
          error={errors.password && f.password[1]} hint={a.passwordHint} onBlur={blur('password')} />
        <button className="btn wide" type="submit" disabled={busy}>{a.submitRegister}</button>
      </form>
      <p className="switch-auth">{a.haveAccount} <Link href={loginHref}>{a.toLogin}</Link></p>
      <p className="proto">{a.prototype}</p>
    </div>
  );
}
