"use client";

import { useState } from "react";
import { Globe } from "lucide-react";

export function TranslateWidget({ transparent = false }: { transparent?: boolean }) {
  const [lang, setLang] = useState<"id" | "en">("id");

  const handleToggle = () => {
    const next = lang === "id" ? "en" : "id";
    setLang(next);
    document.documentElement.lang = next;
    // If Google Translate combo exists on page, trigger it
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (select) {
      select.value = next;
      select.dispatchEvent(new Event("change"));
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Ubah bahasa tampilan (saat ini ${lang.toUpperCase()})`}
      className={`inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-colors ${
        transparent
          ? "bg-white/15 text-white hover:bg-white/25"
          : "bg-mint-200/70 text-teal-900 hover:bg-mint-200 dark:bg-teal-900/60 dark:text-mint-50"
      }`}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span>{lang === "id" ? "ID" : "EN"}</span>
    </button>
  );
}
