import { createContext } from "react";
import type { Language } from "@/lib/translations";

export type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
  t: (text: string, values?: Record<string, string | number>) => string;
  locale: string;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);
