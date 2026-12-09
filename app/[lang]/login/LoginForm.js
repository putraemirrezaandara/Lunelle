'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import Field from '@/components/Field';
import { useLang } from '@/components/LangProvider';
import { login } from '@/lib/store';
import { RULES, checkForm, safeNext } from '@/lib/validate';

const NAMES = ['email', 'loginPassword'];

export default function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get('next'));
  const { t, to } = useLang();
  const { toast } = useCart();
  const a = t.auth;
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = checkForm(form, NAMES);
    setErrors(found);
    const firstBad = NAMES.find((n) => found[n]);
    if (firstBad) { form.elements[firstBad].focus(); return; }
    setBusy(true);
    const res = await login(form.elements.email.value, form.elements.loginPassword.value);
    setBusy(false);
    if (res.error) { setFailed(true); return; }
    toast(a.loggedIn(res.user.name));
    router.push(next || to('/account'));
  }

  const blur = (n) => (e) => setErrors((prev) => ({ ...prev, [n]: !RULES[n](e.target.value) }));
  const registerHref = to('/register') + (next ? `?next=${encodeURIComponent(next)}` : '');

  return (
    <div className="wrap page auth">
      <h1 className="page-title">{a.loginTitle}</h1>
      <p className="intro">{a.loginIntro}</p>
      <form className="stack" onSubmit={submit} noValidate>
        {failed && <p className="form-error" role="alert">{a.wrong}</p>}
        <Field name="email" type="email" ac="email" mode="email" label={a.fields.email[0]}
          error={errors.email && a.fields.email[1]} onBlur={blur('email')} />
        <Field name="loginPassword" type="password" ac="current-password" label={a.fields.loginPassword[0]}
          error={errors.loginPassword && a.fields.loginPassword[1]} onBlur={blur('loginPassword')} />
        <button className="btn wide" type="submit" disabled={busy}>{a.submitLogin}</button>
      </form>
      <p className="switch-auth">{a.noAccount} <Link href={registerHref}>{a.toRegister}</Link></p>
      <p className="proto">{a.prototype}</p>
    </div>
  );
}
