// Shared field rules for the checkout, account and tracking forms.
export const RULES = {
  name: (v) => v.trim() !== '',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  // Spaces, dashes, brackets and a leading + are fine; 9 to 16 digits once they are removed.
  hp: (v) => /^\+?\d{9,16}$/.test(v.replace(/[\s\-()]/g, '')),
  password: (v) => v.length >= 8,
  loginPassword: (v) => v !== '',
  no: (v) => /^LN-\d{6}-\d{4}$/i.test(v.trim()),
};

/** Checks the named fields of a form; returns { field: hasError }. */
export function checkForm(form, names) {
  const errors = {};
  for (const n of names) errors[n] = !RULES[n](form.elements[n].value);
  return errors;
}

/** Only allow returning to a page on this site after logging in. */
export const safeNext = (v) => (v && v.startsWith('/') && !v.startsWith('//') ? v : null);
