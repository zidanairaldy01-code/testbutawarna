import React from "react";
import { useLanguage } from "../lib/LanguageContext";

interface TestProgressProps {
  currentIndex: number;
  total: number;
  answers: Record<number, string>;
}

/**
 * Komponen bilah kemajuan tes yang menampilkan status setiap pelat secara visual.
 * Setiap pelat ditampilkan sebagai segmen berwarna:
 * - Biru  : pelat yang sedang aktif
 * - Hijau : pelat yang sudah dijawab
 * - Kuning: pelat yang dilewati (tidak terlihat)
 * - Abu   : pelat yang belum dijawab
 *
 * @param currentIndex Indeks pelat yang sedang ditampilkan (berbasis 0).
 * @param total        Total jumlah pelat dalam tes.
 * @param answers      Rekam jawaban pengguna berdasarkan ID pelat.
 */
export default function TestProgress({ currentIndex, total, answers }: TestProgressProps) {
  const { t } = useLanguage();

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-500 dark:text-zinc-400">
          {t("progressLabel")}
        </span>
        <span className="font-bold text-zinc-900 dark:text-zinc-100">
          {t("progressPlateOf", { current: String(currentIndex + 1), total: String(total) })}
        </span>
      </div>
      
      {/* Progress track */}
      <div className="flex gap-2">
        {Array.from({ length: total }).map((_, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[idx + 1] !== undefined && answers[idx + 1] !== "";
          const isSkipped = answers[idx + 1] === "";
          
          let colorClass = "bg-zinc-200 dark:bg-zinc-800";
          if (isCurrent) {
            colorClass = "bg-blue-600 dark:bg-blue-500 ring-4 ring-blue-100 dark:ring-blue-950/50 scale-110";
          } else if (isAnswered) {
            colorClass = "bg-emerald-600 dark:bg-emerald-500";
          } else if (isSkipped) {
            colorClass = "bg-amber-500 dark:bg-amber-400";
          }
          
          return (
            <div
              key={idx}
              className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${colorClass}`}
              title={`Plate ${idx + 1}`}
            />
          );
        })}
      </div>
    </div>
  );
}
