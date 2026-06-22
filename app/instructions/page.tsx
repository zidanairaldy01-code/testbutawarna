"use client";

import React, { useState } from "react";
import Link from "next/link";
import InstructionChecklist from "../../components/InstructionChecklist";
import DisclaimerCard from "../../components/DisclaimerCard";
import { useLanguage } from "../../lib/LanguageContext";

export default function InstructionsPage() {
  const { t } = useLanguage();
  const [isCalibrated, setIsCalibrated] = useState(false);

  return (
    <div className="flex-1 bg-zinc-50 py-16 dark:bg-black">
      <div className="mx-auto max-w-2xl px-6">
        
        {/* Card Container */}
        <div className="space-y-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50">
          
          <div className="space-y-2 text-center sm:text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {t("instTitle")}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t("instSubtitle")}
            </p>
          </div>

          {/* Guidelines */}
          <div className="rounded-2xl bg-zinc-50 p-6 space-y-4 text-sm leading-relaxed text-zinc-700 dark:bg-zinc-800/30 dark:text-zinc-300">
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100">
              {t("instProcTitle")}
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>{t("instStep1")}</li>
              <li>{t("instStep2")}</li>
              <li>{t("instStep3")}</li>
              <li>{t("instStep4")}</li>
              <li>{t("instStep5")}</li>
            </ul>
          </div>

          {/* Checklist */}
          <InstructionChecklist onCompleteChange={setIsCalibrated} />

          {/* Disclaimer */}
          <DisclaimerCard />

          {/* CTA Actions */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t("backToHome")}
            </Link>
            
            <Link
              href="/test"
              aria-disabled={!isCalibrated}
              tabIndex={isCalibrated ? 0 : -1}
              onClick={(e) => {
                if (!isCalibrated) {
                  e.preventDefault();
                  return;
                }
                // Hapus data tes lama dari localStorage agar tes baru dapat dimulai dari awal (indeks 0)
                localStorage.removeItem("cvd_test_answers");
                localStorage.removeItem("cvd_test_index");
              }}
              className={`inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-semibold transition-all duration-200 shadow-md ${
                isCalibrated
                  ? "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                  : "bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none dark:bg-zinc-800 dark:text-zinc-600"
              }`}
            >
              {t("startScreening")}
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
