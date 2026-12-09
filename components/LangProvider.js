'use client';

import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, dict, href } from '@/lib/i18n';

const LangContext = createContext(DEFAULT_LOCALE);

export default function LangProvider({ lang, children }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** The current language, its words, and a helper that builds addresses in it. */
export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: dict(lang), to: (path) => href(lang, path) };
}
