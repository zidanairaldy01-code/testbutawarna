"use client";

import React from "react";
import { useLanguage } from "../lib/LanguageContext";

/**
 * Komponen LanguageSwitcher untuk beralih bahasa antarmuka secara dinamis.
 * Mengatur perubahan bahasa melalui hook konteks kustom useLanguage.
 */
export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex rounded-full bg-zinc-100 p-1 shadow-inner dark:bg-zinc-800/80">
      <button
        onClick={() => setLanguage("en")}
        className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
          language === "en"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-50"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("id")}
        className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
          language === "id"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-50"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
        }`}
      >
        ID
      </button>
    </div>
  );
}
