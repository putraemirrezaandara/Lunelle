'use client';

import { useState } from 'react';
import { MAX_QTY } from '@/lib/products';
import { useCart } from './CartProvider';
import { useLang } from './LangProvider';
import Stepper from './Stepper';

export default function AddToCart({ id, name }) {
  const [qty, setQty] = useState(1);
  const { add, toast } = useCart();
  const { t } = useLang();
  return (
    <div className="buy">
      <Stepper qty={qty} label={name} onChange={(n) => setQty(Math.max(1, Math.min(MAX_QTY, n)))} />
      <button className="btn" type="button" onClick={() => { add(id, qty); toast(t.product.added(qty, name)); }}>
        {t.product.add}
      </button>
    </div>
  );
}
