import React, { useState } from "react";
import { TestResult } from "../lib/scoring";
import DiagnosisBadge from "./DiagnosisBadge";
import { useLanguage } from "../lib/LanguageContext";
import { plates } from "../data/plates";

interface ResultCardProps {
  result: TestResult;
  answers: Record<number, string>;
  onReset: () => void;
}

/**
 * Komponen kartu hasil tes yang menampilkan keseluruhan diagnosis visi warna pengguna.
 * Berisi indikator diagnosis, gauge tingkat konsistensi, batang skor kecocokan profil,
 * penjelasan klinis, rekomendasi tindak lanjut, dan tombol ulangi tes.
 *
 * @param result   Objek TestResult berisi skor, diagnosis, dan penjelasan dari mesin penilaian.
 * @param answers  Rekam jawaban pengguna berdasarkan ID pelat.
 * @param onReset  Fungsi callback untuk mereset tes dan kembali ke halaman instruksi.
 */
export default function ResultCard({ result, answers, onReset }: ResultCardProps) {
  const { t } = useLanguage();
  const [showBreakdown, setShowBreakdown] = useState(false);

  // Daftar batang skor untuk tiga profil visi warna yang diuji
  const scoreBars = [
    { label: t("normalVisionMatch"), value: result.normalScore, color: "bg-emerald-500" },
    { label: t("protanVisionMatch"), value: result.protanScore, color: "bg-red-500" },
    { label: t("deutanVisionMatch"), value: result.deutanScore, color: "bg-orange-500" },
  ];

  // Menentukan warna kotak ringkasan berdasarkan tipe hasil diagnosis
  let summaryBg = "bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200/60 dark:border-zinc-700/50 text-zinc-900 dark:text-zinc-100";
  let summaryIconBg = "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400";
  let summaryTitleColor = "text-zinc-800 dark:text-zinc-200";

  if (result.type === "normal") {
    summaryBg = "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/30 text-emerald-900 dark:text-emerald-100";
    summaryIconBg = "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400";
    summaryTitleColor = "text-emerald-800 dark:text-emerald-200";
  } else if (result.type === "protan" || result.type === "deutan" || result.type === "red_green") {
    summaryBg = "bg-red-50/70 dark:bg-red-950/20 border-red-200/50 dark:border-red-900/30 text-red-900 dark:text-red-100";
    summaryIconBg = "bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400";
    summaryTitleColor = "text-red-800 dark:text-red-200";
  } else if (result.type === "inconclusive" || result.type === "calibration") {
    summaryBg = "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-900/30 text-amber-900 dark:text-amber-100";
    summaryIconBg = "bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400";
    summaryTitleColor = "text-amber-800 dark:text-amber-200";
  }

  // Fungsi pembantu untuk merender ikon SVG kustom berdasarkan tipe dampak harian
  const getImpactIcon = (icon: "traffic" | "chart" | "food" | "fashion" | "calibration") => {
    switch (icon) {
      case "traffic":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <rect x="8" y="2" width="8" height="20" rx="4" fill="currentColor" fillOpacity="0.15" />
            <circle cx="12" cy="7" r="2" fill="currentColor" />
            <circle cx="12" cy="12" r="2" fill="currentColor" fillOpacity="0.5" />
            <circle cx="12" cy="17" r="2" fill="currentColor" fillOpacity="0.5" />
          </svg>
        );
      case "chart":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        );
      case "food":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      case "fashion":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21m0 0l-1-.75L7 21m2 0h3M18 10.5c0 2.623-2.31 4.5-5.5 4.5S7 13.123 7 10.5 9.31 6 12.5 6s5.5 1.877 5.5 4.5zM12 2v4" />
          </svg>
        );
      case "calibration":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full space-y-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50">
      
      {/* Diagnosis Header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {t("resultTitle")}
          </span>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {result.diagnosis}
          </h2>
        </div>
        <DiagnosisBadge diagnosis={result.diagnosis} />
      </div>

      {/* Box Penjelasan Ringkas */}
      <div className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-start transition-colors duration-300 ${summaryBg}`}>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${summaryIconBg}`}>
          {result.type === "normal" ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          )}
        </div>
        <div className="space-y-1">
          <h4 className={`text-sm font-bold ${summaryTitleColor}`}>
            {t("resultSummaryTitle")}
          </h4>
          <p className="text-sm leading-relaxed opacity-95 font-medium">
            {result.easySummary}
          </p>
        </div>
      </div>

      {/* Confidence gauge */}
      <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-800/40">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {t("resultConfidenceLabel")}
          </span>
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {result.confidence}%
          </span>
        </div>
        <div className="mt-3 h-2.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-1000 dark:bg-blue-500"
            style={{ width: `${result.confidence}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          {t("resultConfidenceDesc")}
        </p>
      </div>

      {/* Detailed Match Scores */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          {t("resultProfileBreakdown")}
        </h3>
        
        <div className="space-y-4">
          {scoreBars.map((bar, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {bar.label}
                </span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">
                  {bar.value}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full ${bar.color} transition-all duration-1000`}
                  style={{ width: `${bar.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dampak Kehidupan Sehari-hari */}
      {result.dailyImpact && result.dailyImpact.length > 0 && (
        <div className="space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {t("resultDailyImpactTitle")}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {result.dailyImpact.map((item, idx) => (
              <div 
                key={idx} 
                className="flex gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/40 p-4 transition-all hover:bg-zinc-50 dark:border-zinc-800/60 dark:bg-zinc-900/20 dark:hover:bg-zinc-800/20"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50/70 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                  {getImpactIcon(item.icon)}
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collapsible Analisis Jawaban Per Pelat */}
      <div className="space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex w-full items-center justify-between py-2 text-left font-bold text-zinc-900 dark:text-zinc-100"
        >
          <div className="space-y-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {t("resultBreakdownTitle")}
            </h3>
            <p className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
              {t("resultBreakdownDesc")}
            </p>
          </div>
          <span className="ml-2 rounded-full bg-zinc-100 p-1.5 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 transition-colors">
            {showBreakdown ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </span>
        </button>

        {showBreakdown && (
          <div className="mt-4 space-y-3 rounded-2xl border border-zinc-100 bg-zinc-50/20 p-4 dark:border-zinc-800/40 dark:bg-zinc-900/10">
            <div className="hidden grid-cols-6 gap-2 px-2 text-xs font-bold text-zinc-400 dark:text-zinc-500 sm:grid sm:text-center sm:items-center">
              <div className="sm:text-left">{t("plateLabel", { id: "#" })}</div>
              <div>{t("yourAnswerLabel")}</div>
              <div>{t("expectedNormalLabel")}</div>
              <div>{t("expectedProtanLabel")}</div>
              <div>{t("expectedDeutanLabel")}</div>
              <div>Status</div>
            </div>
            
            <div className="space-y-3">
              {plates.map((plate) => {
                const userAnswer = answers[plate.id] || "";
                const cleanUser = userAnswer.trim().replace(/[^0-9]/g, "");
                const cleanNormal = (plate.answerNormal || "").trim().replace(/[^0-9]/g, "");
                const cleanProtan = (plate.answerProtan || "").trim().replace(/[^0-9]/g, "");
                const cleanDeutan = (plate.answerDeutan || "").trim().replace(/[^0-9]/g, "");

                let matchText = t("matchNone");
                let matchColor = "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-700/30";

                if (cleanUser === cleanNormal && cleanNormal !== "") {
                  matchText = t("matchNormal");
                  matchColor = "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-200/40 dark:border-emerald-900/30";
                } else if (cleanUser === cleanProtan && cleanProtan !== "") {
                  matchText = t("matchProtan");
                  matchColor = "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/40 dark:border-red-900/30";
                } else if (cleanUser === cleanDeutan && cleanDeutan !== "") {
                  matchText = t("matchDeutan");
                  matchColor = "bg-orange-50 text-orange-700 dark:bg-orange-950/20 dark:text-orange-400 border border-orange-200/40 dark:border-orange-900/30";
                } else if (cleanUser === "" && cleanNormal !== "") {
                  if (cleanProtan === "") {
                    matchText = t("matchProtan");
                    matchColor = "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/40 dark:border-red-900/30";
                  } else if (cleanDeutan === "") {
                    matchText = t("matchDeutan");
                    matchColor = "bg-orange-50 text-orange-700 dark:bg-orange-950/20 dark:text-orange-400 border border-orange-200/40 dark:border-orange-900/30";
                  } else {
                    matchText = t("skippedLabel");
                    matchColor = "bg-zinc-100 text-zinc-400 dark:bg-zinc-900/40 dark:text-zinc-600 border border-zinc-200/20 dark:border-zinc-800/10";
                  }
                }

                return (
                  <div 
                    key={plate.id} 
                    className="flex flex-col gap-2 rounded-xl border border-zinc-100 bg-white p-3.5 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900/30 sm:grid sm:grid-cols-6 sm:items-center sm:gap-2 sm:p-2 sm:text-center"
                  >
                    <div className="flex items-center justify-between sm:justify-start sm:text-left font-bold text-zinc-800 dark:text-zinc-200 text-sm pl-1">
                      <span>{t("plateLabel", { id: plate.id.toString() })}</span>
                      <span className="sm:hidden text-xs font-normal text-zinc-400">
                        {plate.plateType}
                      </span>
                    </div>

                    <div className="flex justify-between items-center sm:justify-center">
                      <span className="text-xs text-zinc-400 sm:hidden">{t("yourAnswerLabel")}</span>
                      <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50 bg-zinc-50 px-2 py-0.5 rounded dark:bg-zinc-800/40">
                        {userAnswer || "-"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center sm:justify-center">
                      <span className="text-xs text-zinc-400 sm:hidden">{t("expectedNormalLabel")}</span>
                      <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        {plate.answerNormal || t("skippedLabel")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center sm:justify-center">
                      <span className="text-xs text-zinc-400 sm:hidden">{t("expectedProtanLabel")}</span>
                      <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                        {plate.answerProtan || t("skippedLabel")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center sm:justify-center">
                      <span className="text-xs text-zinc-400 sm:hidden">{t("expectedDeutanLabel")}</span>
                      <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                        {plate.answerDeutan || t("skippedLabel")}
                      </span>
                    </div>

                    <div className="mt-1 sm:mt-0 flex justify-end sm:justify-center pt-2 sm:pt-0 border-t border-zinc-100 sm:border-t-0 dark:border-zinc-800/60">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${matchColor}`}>
                        {matchText}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Explanation and Recommendations */}
      <div className="space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
        <div>
          <h4 className="font-semibold text-zinc-900 dark:text-zinc-200">
            {t("resultExplanationTitle")}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {result.explanation}
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-zinc-900 dark:text-zinc-200">
            {t("resultRecommendationTitle")}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {result.recommendation}
          </p>
        </div>
      </div>

      {/* Reset CTA */}
      <div className="flex justify-end pt-4">
        <button
          onClick={onReset}
          className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-zinc-800 hover:shadow-xl dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          {t("resultRetakeBtn")}
        </button>
      </div>

    </div>
  );
}
