'use client';

import { useLang } from './LangProvider';

export default function Stepper({ qty, label, onChange }) {
  const { t } = useLang();
  return (
    <div className="qty">
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={t.qty.less(label)}>&minus;</button>
      <output aria-label={t.qty.label}>{qty}</output>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label={t.qty.more(label)}>+</button>
    </div>
  );
}
