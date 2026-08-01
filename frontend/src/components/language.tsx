"use client";

import { createContext, useContext, useMemo, useState } from "react";

type Lang = "en" | "ml";

type Dictionary = {
  tagline: string;
  consult: string;
};

const dict: Record<Lang, Dictionary> = {
  en: {
    tagline: "Your Trusted Insurance & Financial Advisory Partner",
    consult: "Get Free Consultation",
  },
  ml: {
    tagline: "നിങ്ങളുടെ വിശ്വസ്ത ഇൻഷുറൻസ് & ഫിനാൻഷ്യൽ അഡ്വൈസറി പങ്കാളി",
    consult: "സൗജന്യ കൺസൾട്ടേഷൻ നേടുക",
  },
};

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dictionary;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const value = useMemo(() => ({ lang, setLang, t: dict[lang] }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <button
      aria-label="Toggle language"
      onClick={() => setLang(lang === "en" ? "ml" : "en")}
      className="rounded-xl px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground/70 hover:bg-primary/5 dark:hover:bg-white/10"
    >
      {lang === "en" ? "ML" : "EN"}
    </button>
  );
}
