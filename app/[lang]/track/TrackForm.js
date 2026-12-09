'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Field from '@/components/Field';
import { useLang } from '@/components/LangProvider';
import { findForTracking } from '@/lib/store';
import { RULES, checkForm } from '@/lib/validate';

const NAMES = ['no', 'hp'];

export default function TrackForm() {
  const router = useRouter();
  const { t, to } = useLang();
  const k = t.track;
  const [errors, setErrors] = useState({});
  const [missing, setMissing] = useState(false);

  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = checkForm(form, NAMES);
    setErrors(found);
    const firstBad = NAMES.find((n) => found[n]);
    if (firstBad) { form.elements[firstBad].focus(); return; }
    const order = findForTracking(form.elements.no.value, form.elements.hp.value);
    if (!order) { setMissing(true); return; }
    router.push(to(`/orders/${order.no}`));
  }

  const blur = (n) => (e) => setErrors((prev) => ({ ...prev, [n]: !RULES[n](e.target.value) }));

  return (
    <div className="wrap page auth">
      <h1 className="page-title">{k.title}</h1>
      <p className="intro">{k.intro}</p>
      <form className="stack" onSubmit={submit} noValidate>
        {missing && <p className="form-error" role="alert">{k.notFound}</p>}
        <Field name="no" ac="off" label={k.fields.no[0]} error={errors.no && k.fields.no[1]} onBlur={blur('no')} />
        <Field name="hp" type="tel" ac="tel" mode="tel" label={k.fields.hp[0]}
          error={errors.hp && k.fields.hp[1]} onBlur={blur('hp')} />
        <button className="btn wide" type="submit">{k.submit}</button>
      </form>
      <p className="switch-auth">{k.haveAccount} <Link href={to('/account')}>{k.accountLink}</Link>.</p>
      <p className="proto">{k.prototype}</p>
    </div>
  );
}
