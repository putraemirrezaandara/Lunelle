'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { MAX_QTY, byId } from '@/lib/products';

const KEY = 'lunelle-cart';
const listeners = new Set();

function subscribe(cb) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}
function read() {
  try { return localStorage.getItem(KEY) || '{}'; } catch { return '{}'; }
}
function write(cart) {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage blocked: the cart just will not persist */ }
  listeners.forEach((cb) => cb());
}
function parse(raw) {
  try { return JSON.parse(raw) || {}; } catch { return {}; }
}

const noop = () => () => {};
/** False on the server and during hydration, true once the browser's saved data can be shown. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const raw = useSyncExternalStore(subscribe, read, () => '{}');
  const [message, setMessage] = useState('');
  const [shown, setShown] = useState(false);
  const timer = useRef(null);

  const toast = useCallback((text) => {
    setMessage(text);
    setShown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 2200);
  }, []);

  const setQty = useCallback((id, qty) => {
    const cart = parse(read());
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, MAX_QTY);
    write(cart);
  }, []);
  const add = useCallback((id, qty) => setQty(id, (parse(read())[id] || 0) + qty), [setQty]);
  const clear = useCallback(() => write({}), []);

  const value = useMemo(() => {
    const lines = Object.entries(parse(raw))
      .map(([id, qty]) => ({ p: byId(id), qty }))
      .filter((l) => l.p && l.qty > 0);
    return {
      lines,
      total: lines.reduce((sum, l) => sum + l.p.price * l.qty, 0),
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      setQty, add, clear, toast,
    };
  }, [raw, setQty, add, clear, toast]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className={shown ? 'toast show' : 'toast'} role="status" aria-live="polite">{message}</div>
    </CartContext.Provider>
  );
}
