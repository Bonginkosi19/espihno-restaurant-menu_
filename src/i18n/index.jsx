import React, { createContext, useContext, useState, useCallback } from 'react';
import { strings, languages } from './strings';

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: (k) => k });

const STORAGE_KEY = 'espinho-lang';

function readInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && strings[saved]) return saved;
  } catch (_) {
    // private mode / disabled storage — fall through
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // ignore write failures
    }
  }, []);

  const t = useCallback(
    (key) => {
      const table = strings[lang] || strings.en;
      return table[key] ?? strings.en[key] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useT() {
  return useContext(LanguageContext);
}

export default LanguageProvider;
