"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { calculateDiagnosis, TestResult } from "../../lib/scoring";
import ResultCard from "../../components/ResultCard";
import DisclaimerCard from "../../components/DisclaimerCard";

import { useLanguage } from "../../lib/LanguageContext";
import { plates } from "../../data/plates";

/**
 * Halaman hasil tes yang menghitung dan menampilkan diagnosis visi warna pengguna.
 * Memuat jawaban dari localStorage, menghitung diagnosis sesuai bahasa aktif,
 * dan menampilkan ResultCard. Jika tes belum selesai, pengguna diarahkan kembali ke instruksi.
 */
export default function ResultPage() {
  const { language } = useLanguage();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<TestResult | null>(null);

  // Muat jawaban tes dan hitung diagnosis saat komponen dimuat atau saat bahasa berubah
  useEffect(() => {
    setMounted(true);
    const savedAnswers = localStorage.getItem("cvd_test_answers");
    const savedIndex = localStorage.getItem("cvd_test_index");
    
    // Periksa apakah tes sudah selesai
    if (!savedAnswers || !savedIndex || parseInt(savedIndex, 10) < plates.length) {
      // Tes belum selesai atau tidak ada data: arahkan ke halaman instruksi
      router.push("/instructions");
      return;
    }

    try {
      const parsedAnswers = JSON.parse(savedAnswers);
      setAnswers(parsedAnswers);
      // Hitung diagnosis berdasarkan jawaban dan bahasa yang sedang aktif
      const computedResult = calculateDiagnosis(parsedAnswers, language);
      setResult(computedResult);
    } catch (e) {
      console.error("Gagal menghitung hasil tes:", e);
      router.push("/instructions");
    }
  }, [router, language]);

  /**
   * Mereset semua data tes dari localStorage dan mengarahkan pengguna kembali ke instruksi.
   * Digunakan oleh tombol "Ulangi Tes" pada komponen ResultCard.
   */
  const handleReset = () => {
    localStorage.removeItem("cvd_test_answers");
    localStorage.removeItem("cvd_test_index");
    router.push("/instructions");
  };

  if (!mounted || !result) {
    return (
      <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-zinc-900 dark:border-zinc-800 dark:border-t-zinc-100" />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-zinc-50 py-16 dark:bg-black">
      <div className="mx-auto max-w-2xl px-6 space-y-8">
        
        {/* Kartu hasil diagnosis lengkap */}
        <ResultCard result={result} answers={answers} onReset={handleReset} />

        {/* Peringatan medis di bagian bawah halaman */}
        <DisclaimerCard />

      </div>
    </div>
  );
}
