import React from "react";
import { useLanguage } from "../lib/LanguageContext";

/**
 * Komponen kartu peringatan medis yang ditampilkan di setiap halaman utama.
 * Menginformasikan pengguna bahwa hasil tes ini bukan pengganti pemeriksaan mata profesional.
 * Teks peringatan didukung multibahasa melalui hook useLanguage.
 */
export default function DisclaimerCard() {
  const { t } = useLanguage();

  return (
    <div className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-6 text-amber-900 shadow-sm backdrop-blur-md dark:border-amber-950/30 dark:bg-amber-950/10 dark:text-amber-200">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <div className="space-y-1">
          <h4 className="font-semibold tracking-tight text-amber-900 dark:text-amber-300">
            {t("medicalDisclaimerTitle")}
          </h4>
          <p className="text-sm leading-relaxed opacity-90">
            {t("medicalDisclaimerText")}
          </p>
        </div>
      </div>
    </div>
  );
}
