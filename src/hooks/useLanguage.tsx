import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { translate, type Language } from "@/lib/translations";

const storageKey = "spyall-language";
type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
  t: (text: string, values?: Record<string, string | number>) => string;
  locale: string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem(storageKey) === "nb" ? "nb" : "en"; }
    catch { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem(storageKey, language); } catch { /* Storage can be unavailable in private browsing. */ }
  }, [language]);
  const t = useCallback((text: string, values?: Record<string, string | number>) => translate(language, text, values), [language]);
  return (
    <LanguageContext.Provider value={{ language, t, locale: language === "nb" ? "nb-NO" : "en-US", toggleLanguage: () => setLanguage(current => current === "en" ? "nb" : "en") }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};