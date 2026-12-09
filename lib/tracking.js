// Simulated shipment progress. In the prototype every step arrives STEP_MS after the
// one before, so the whole journey can be watched in a few minutes. A real version
// would replace timeline() with data from a JNE / J&T tracking API.

export const STEP_MS = 2 * 60 * 1000;

const STEPS = [
  ['placed', 0],
  ['paid', 0.25],
  ['packing', 1],
  ['shipped', 2],
  ['transit', 3],
  ['out', 5],
  ['delivered', 6],
];

export function timeline(order, now) {
  const steps = STEPS.map(([key, offset]) => {
    const at = order.createdAt + offset * STEP_MS;
    return { key, at, done: now >= at };
  });
  const current = [...steps].reverse().find((s) => s.done)?.key ?? 'placed';
  return { steps, current, shipped: steps[3].done };
}

/** A stable, made-up tracking number in the courier's usual shape. */
export function resiFor(order) {
  let n = 0;
  for (const ch of order.no) n = (n * 31 + ch.charCodeAt(0)) % 1e10;
  const digits = String(n).padStart(10, '0');
  return order.ship.startsWith('jnt') ? `JP${digits}` : `CGK${digits}${String(order.createdAt).slice(-3)}`;
}

export function formatTime(ts, lang) {
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(ts);
}
