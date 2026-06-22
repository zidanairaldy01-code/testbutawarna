"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { plates } from "../../data/plates";
import PlateRenderer from "../../components/PlateRenderer";
import TestProgress from "../../components/TestProgress";
import CountdownTimer from "../../components/CountdownTimer";
import { useLanguage } from "../../lib/LanguageContext";

/**
 * Halaman tes interaktif utama tempat pengguna menjawab setiap pelat secara berurutan.
 * Menyimpan kemajuan tes ke localStorage agar dapat dilanjutkan jika halaman direfresh.
 * Mendukung pengiriman jawaban melalui form, tombol lewati, dan hitung mundur otomatis.
 */
export default function TestPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  
  // Status tes: indeks pelat saat ini, rekam jawaban, dan nilai input pengguna
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [inputValue, setInputValue] = useState("");
  
  const inputRef = useRef<HTMLInputElement>(null);

  // Muat ulang kemajuan tes dari localStorage saat komponen pertama kali dimuat (keamanan hidrasi)
  useEffect(() => {
    setMounted(true);
    const savedIdx = localStorage.getItem("cvd_test_index");
    const savedAnswers = localStorage.getItem("cvd_test_answers");
    
    if (savedIdx !== null) {
      setCurrentIdx(parseInt(savedIdx, 10));
    }
    if (savedAnswers !== null) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (e) {
        console.error("Gagal memuat jawaban tersimpan:", e);
      }
    }
  }, [router]);

  /**
   * Menyimpan kemajuan tes ke localStorage agar tidak hilang saat halaman direfresh.
   *
   * @param newIdx      Indeks pelat berikutnya yang akan ditampilkan.
   * @param newAnswers  Rekam jawaban terbaru pengguna.
   */
  const saveProgress = (newIdx: number, newAnswers: Record<number, string>) => {
    localStorage.setItem("cvd_test_index", newIdx.toString());
    localStorage.setItem("cvd_test_answers", JSON.stringify(newAnswers));
  };

  // Fokuskan kolom input secara otomatis setiap kali pelat berganti
  useEffect(() => {
    if (mounted && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentIdx, mounted]);

  const currentPlate = plates[currentIdx];

  // Pastikan komponen terhidrasi dan pelat saat ini valid sebelum merender UI utama
  if (!mounted || !currentPlate) {
    return (
      <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-zinc-900 dark:border-zinc-800 dark:border-t-zinc-100" />
      </div>
    );
  }

  /**
   * Menyimpan jawaban pelat saat ini dan berpindah ke pelat berikutnya.
   * Jika semua pelat sudah dijawab, menyimpan hasil final dan mengarahkan ke halaman hasil.
   *
   * @param finalAnswer Jawaban akhir pengguna untuk pelat saat ini (string kosong jika dilewati).
   */
  const handleNext = (finalAnswer: string) => {
    const updatedAnswers = { ...answers, [currentPlate.id]: finalAnswer };
    setAnswers(updatedAnswers);
    setInputValue("");

    const nextIdx = currentIdx + 1;
    if (nextIdx < plates.length) {
      // Masih ada pelat berikutnya: lanjut ke pelat selanjutnya
      setCurrentIdx(nextIdx);
      saveProgress(nextIdx, updatedAnswers);
    } else {
      // Semua pelat selesai: simpan jawaban final dan navigasi ke halaman hasil
      localStorage.setItem("cvd_test_answers", JSON.stringify(updatedAnswers));
      localStorage.setItem("cvd_test_index", nextIdx.toString());
      router.push("/result");
    }
  };

  /**
   * Menangani pengiriman form jawaban oleh pengguna.
   * Mencegah perilaku submit bawaan browser dan memanggil handleNext.
   */
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleNext(inputValue);
  };

  /**
   * Menangani aksi lewati ketika pengguna tidak dapat melihat angka pada pelat.
   * Mengirim string kosong sebagai jawaban untuk pelat saat ini.
   */
  const onSkip = () => {
    handleNext(""); // String kosong menandakan pelat dilewati atau tidak terlihat
  };

  /**
   * Dipanggil secara otomatis oleh CountdownTimer saat waktu habis.
   * Melanjutkan ke pelat berikutnya tanpa jawaban dari pengguna.
   */
  const onTimeout = () => {
    handleNext(""); // Lanjut otomatis ketika waktu habis
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 py-12 px-6 dark:bg-black">
      <div className="w-full max-w-lg space-y-6">
        
        {/* Header with Progress and Timer */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <TestProgress
            currentIndex={currentIdx}
            total={plates.length}
            answers={answers}
          />
          <div className="flex shrink-0 items-center justify-end">
            <CountdownTimer
              seconds={8}
              onTimeout={onTimeout}
              isActive={true}
              triggerKey={currentIdx}
            />
          </div>
        </div>

        {/* Plate Render Window */}
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50">
          <PlateRenderer dots={currentPlate.dots} size={280} />
          
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {currentPlate.plateType} {t("plateTypeSuffix")}
          </p>
        </div>

        {/* Inputs Panel */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50">
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <label 
                htmlFor="number-input"
                className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
              >
                {t("inputLabel")}
              </label>
              <input
                ref={inputRef}
                id="number-input"
                type="text"
                pattern="[0-9]*"
                inputMode="numeric"
                placeholder={t("inputPlaceholder")}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-center text-lg font-bold tracking-widest text-zinc-900 shadow-inner focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder-zinc-700 dark:focus:border-blue-500 dark:focus:bg-zinc-950 dark:focus:ring-blue-950/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={onSkip}
                className="rounded-full border border-zinc-200 bg-white py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {t("skipBtn")}
              </button>
              
              <button
                type="submit"
                className="rounded-full bg-zinc-900 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-zinc-850 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {t("submitBtn")}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
