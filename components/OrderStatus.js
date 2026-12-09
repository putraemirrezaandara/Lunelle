'use client';

import { useSyncExternalStore } from 'react';

const TICK_MS = 15000;

function subscribe(cb) {
  const id = setInterval(cb, TICK_MS);
  return () => clearInterval(id);
}
// Rounded so repeated reads within one tick return the same value.
const snapshot = () => Math.floor(Date.now() / TICK_MS) * TICK_MS;

/**
 * The current time, refreshed every 15 seconds so the simulated statuses move on screen.
 * Only read in the browser: on the server it is 0, and the pages using it wait for hydration.
 */
export function useNow() {
  return useSyncExternalStore(subscribe, snapshot, () => 0);
}
