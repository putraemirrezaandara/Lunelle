'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { KEYS, readRaw, subscribe } from './store';

const useRaw = (key, area) => useSyncExternalStore(subscribe, () => readRaw(key, area), () => null);
const parse = (raw, fallback) => {
  try { return JSON.parse(raw) ?? fallback; } catch { return fallback; }
};

/** The logged-in account (name, email, hp), or null. */
export function useUser() {
  const session = useRaw(KEYS.SESSION);
  const users = useRaw(KEYS.USERS);
  return useMemo(() => {
    const email = parse(session, null);
    const u = parse(users, []).find((x) => x.email === email);
    return u ? { name: u.name, email: u.email, hp: u.hp } : null;
  }, [session, users]);
}

export function useOrders() {
  const raw = useRaw(KEYS.ORDERS);
  return useMemo(() => parse(raw, []), [raw]);
}

export const useVerifiedRaw = () => useRaw(KEYS.VERIFIED, 'session');
