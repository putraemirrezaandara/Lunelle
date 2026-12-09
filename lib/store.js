// Prototype data store: accounts and orders live in this browser's localStorage.
// Every function here is the seam to swap for a real backend (for example Supabase
// Auth and a database table) later; the pages only talk to these functions.

const USERS = 'lunelle-users';
const SESSION = 'lunelle-session';
const ORDERS = 'lunelle-orders';
const VERIFIED = 'lunelle-verified'; // orders this tab has proven access to (sessionStorage)

const listeners = new Set();
export function subscribe(cb) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}
const emit = () => listeners.forEach((cb) => cb());

export function readRaw(key, area = 'local') {
  try { return (area === 'session' ? sessionStorage : localStorage).getItem(key); } catch { return null; }
}
function read(key, fallback, area) {
  try { return JSON.parse(readRaw(key, area)) ?? fallback; } catch { return fallback; }
}
function write(key, value, area = 'local') {
  try { (area === 'session' ? sessionStorage : localStorage).setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ }
  emit();
}

export const KEYS = { USERS, SESSION, ORDERS, VERIFIED };

/** 0812..., +62 812..., 62812... all become 0812... so they can be compared. */
export const normalizePhone = (v) => {
  const d = String(v).replace(/\D/g, '');
  return d.startsWith('62') ? `0${d.slice(2)}` : d;
};
const normalizeEmail = (v) => String(v).trim().toLowerCase();

async function hash(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

const publicUser = (u) => (u ? { name: u.name, email: u.email, hp: u.hp } : null);

export function currentUser() {
  const email = read(SESSION, null);
  return publicUser(read(USERS, []).find((u) => u.email === email));
}

export async function register({ name, email, hp, password }) {
  const users = read(USERS, []);
  const key = normalizeEmail(email);
  if (users.some((u) => u.email === key)) return { error: 'taken' };
  const salt = crypto.randomUUID();
  const user = { name: name.trim(), email: key, hp: hp.trim(), salt, hash: await hash(password, salt) };
  write(USERS, [...users, user]);
  // Guest orders placed in this browser with the same WhatsApp number now belong to the account.
  const phone = normalizePhone(user.hp);
  const orders = read(ORDERS, []);
  if (orders.some((o) => !o.email && normalizePhone(o.address.hp) === phone)) {
    write(ORDERS, orders.map((o) => (!o.email && normalizePhone(o.address.hp) === phone ? { ...o, email: key } : o)));
  }
  write(SESSION, key);
  return { user: publicUser(user) };
}

export async function login(email, password) {
  const user = read(USERS, []).find((u) => u.email === normalizeEmail(email));
  if (!user || (await hash(password, user.salt)) !== user.hash) return { error: 'wrong' };
  write(SESSION, user.email);
  return { user: publicUser(user) };
}

export function logout() {
  try { localStorage.removeItem(SESSION); } catch { /* storage blocked */ }
  emit();
}

export function saveOrder(order) {
  write(ORDERS, [...read(ORDERS, []), order]);
  markVerified(order.no);
}

export const allOrders = () => read(ORDERS, []);

export function markVerified(no) {
  const list = read(VERIFIED, [], 'session');
  if (!list.includes(no)) write(VERIFIED, [...list, no], 'session');
}

/** Finds an order by its number and the WhatsApp number used at checkout. */
export function findForTracking(no, hp) {
  const order = allOrders().find((o) => o.no === no.trim().toUpperCase());
  if (!order || normalizePhone(order.address.hp) !== normalizePhone(hp)) return null;
  markVerified(order.no);
  return order;
}

/** Whether this visitor may see an order: it is theirs, or they proved it with the tracking form. */
export function canSee(order, user, verifiedRaw) {
  if (user && order.email === user.email) return true;
  try { return (JSON.parse(verifiedRaw) || []).includes(order.no); } catch { return false; }
}
