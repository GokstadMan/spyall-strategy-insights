import { useCallback, useEffect, useState, type ReactNode } from "react";
import { translate, type Language } from "@/lib/translations";
import { LanguageContext } from "@/hooks/language-context";

const storageKey = "spyall-language";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem(storageKey) === "nb" ? "nb" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, [language]);

  const t = useCallback(
    (text: string, values?: Record<string, string | number>) => translate(language, text, values),
    [language],
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        t,
        locale: language === "nb" ? "nb-NO" : "en-US",
        toggleLanguage: () => setLanguage((current) => (current === "en" ? "nb" : "en")),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
