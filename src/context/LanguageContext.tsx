"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Language, Copy } from "./content";

interface LanguageContextType {
  language: Language;
  translations: Copy;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  language,
  translations,
  children,
}: LanguageContextType & { children: ReactNode }) {
  return (
    <LanguageContext.Provider value={{ language, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage requires LanguageProvider");
  return value;
}
