import React, { useEffect, useState } from "react";
import { useLanguage } from "../lib/LanguageContext";

interface CountdownTimerProps {
  seconds: number;
  onTimeout: () => void;
  isActive: boolean;
  triggerKey: any; // Used to reset the timer when the plate changes
}

/**
 * Komponen timer hitung mundur berbentuk cincin SVG animasi.
 * Menampilkan sisa waktu dalam detik dan secara otomatis memanggil
 * callback onTimeout ketika waktu habis.
 * Warna indikator berubah menjadi merah saat sisa waktu ≤ 2 detik.
 *
 * @param seconds    Durasi awal timer dalam detik.
 * @param onTimeout  Fungsi callback yang dipanggil ketika waktu habis.
 * @param isActive   Status apakah timer sedang berjalan atau tidak.
 * @param triggerKey Nilai yang berubah untuk mereset timer (misalnya, indeks pelat aktif).
 */
export default function CountdownTimer({
  seconds,
  onTimeout,
  isActive,
  triggerKey,
}: CountdownTimerProps) {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(seconds);

  // Reset timer setiap kali triggerKey atau nilai seconds berubah (misalnya pindah ke pelat baru)
  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds, triggerKey]);

  // Efek utama timer: hitung mundur setiap 1 detik, panggil onTimeout jika waktu habis
  useEffect(() => {
    if (!isActive) return;
    if (timeLeft <= 0) {
      onTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    // Bersihkan interval saat komponen di-unmount atau saat timer diperbarui
    return () => clearInterval(timer);
  }, [timeLeft, isActive, onTimeout]);

  // Hitung parameter SVG untuk lingkaran kemajuan
  const radius = 20;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const percentage = (timeLeft / seconds) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-3 rounded-full bg-zinc-100 px-4 py-2 text-zinc-700 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
      <svg className="h-6 w-6 -rotate-90" viewBox="0 0 50 50">
        {/* Background track */}
        <circle
          cx="25"
          cy="25"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="opacity-20"
        />
        {/* Animated indicator */}
        <circle
          cx="25"
          cy="25"
          r={radius}
          fill="none"
          stroke={timeLeft <= 2 ? "#EF4444" : "#10B981"}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-linear"
        />
      </svg>
      <span className="text-sm font-semibold tabular-nums">
        {timeLeft > 0 ? `${timeLeft}s` : t("timeUp")}
      </span>
    </div>
  );
}
