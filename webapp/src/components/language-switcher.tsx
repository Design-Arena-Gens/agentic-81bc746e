"use client";

import { useEffect } from "react";
import type { LanguageKey, MultiLangText } from "@/content/sections";

interface LanguageSwitcherProps {
  language: LanguageKey;
  onChange: (next: LanguageKey) => void;
}

const labels: Record<LanguageKey, MultiLangText> = {
  en: {
    en: "English",
    ar: "الإنجليزية",
  },
  ar: {
    en: "Arabic",
    ar: "العربية",
  },
};

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";
    document.body.dir = root.dir;
  }, [language]);

  return (
    <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-white/70 px-2 py-1 shadow-sm backdrop-blur">
      {(["en", "ar"] as LanguageKey[]).map((code) => {
        const isActive = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              isActive
                ? "bg-primary text-white shadow-lg"
                : "text-dusk hover:bg-primary/10"
            }`}
          >
            {labels[code][language]}
          </button>
        );
      })}
    </div>
  );
}
