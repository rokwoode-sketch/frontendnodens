import { createContext, useContext, useEffect } from 'react';
import { LANGS, localizedPath, stripLang } from './locale';

const LanguageContext = createContext(null);

/** The language comes from the URL, so every language can be indexed and shared. */
export function LanguageProvider({ lang, t, children }) {
  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    document.body.classList.toggle('rtl', t.dir === 'rtl');
  }, [t]);

  const changeLanguage = (code) => {
    if (!LANGS.includes(code)) return;
    try {
      localStorage.setItem('nc_lang', code);
    } catch {
      // storage can be blocked; the URL still carries the language
    }
    if (code === lang) return;
    const { pathname, hash } = window.location;
    window.location.assign(localizedPath(code, stripLang(pathname)) + hash);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, changeLanguage, languages: LANGS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
