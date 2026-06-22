"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "id";

const translations = {
  en: {
    // Navigation/General
    medicalDisclaimerTitle: "Medical Disclaimer",
    medicalDisclaimerText: "This test is intended for screening purposes only and is not a substitute for a professional eye examination. Results may be affected by screen quality, color calibration, lighting conditions, and individual visual factors.",
    backToHome: "Back to Home",
    startScreening: "Start Screening",
    
    // Homepage
    freeScreening: "Free Scientific Screening",
    heroTitle: "Understand Your Color Vision in Minutes",
    heroSubtitle: "Identify potential red-green deficiencies with our deterministic Ishihara-style test. Get insights into Protan (red-weakness) and Deutan (green-weakness) visual profiles.",
    startCta: "Start Color Vision Test",
    cvdSimTitle: "CVD Perception Simulator",
    normalVision: "Normal Vision",
    protanopia: "Protanopia",
    deuteranopia: "Deuteranopia",
    tritanopia: "Tritanopia",
    howCvdSeeTitle: "How People with Color Vision Deficiency See Colors",
    howCvdSeeDesc: "Color vision deficiency occurs when one or more of the color-sensing cone cells in the retina are absent, non-functioning, or shift in spectral sensitivity. Protanopia affects red cones, Deuteranopia affects green cones, and Tritanopia affects blue cones.",
    protanLabel: "Protan Deficiency (Red-Weakness)",
    protanDesc: "Red light sensitivity is reduced. Reds can appear black or dark grey, and orange, yellow, and green can look like a uniform yellow hue.",
    deutanLabel: "Deutan Deficiency (Green-Weakness)",
    deutanDesc: "Green sensitivity is reduced. Similar to Protanopia, greens, reds, and browns can overlap, making Ishihara tests a key screening standard.",
    tritanLabel: "Tritan Deficiency (Blue-Weakness)",
    tritanDesc: "Extremely rare condition affecting blue cones. Blue looks greenish, and yellow looks pinkish or violet.",
    
    // Instructions
    instTitle: "Test Instructions",
    instSubtitle: "Please read these instructions thoroughly before beginning the color vision screening.",
    instProcTitle: "Testing Procedure:",
    instStep1: "You will be shown 14 different plate patterns sequentially.",
    instStep2: "A number is hidden inside the dots of each plate.",
    instStep3: "Type the number you see into the input box and press Enter or click Submit.",
    instStep4: "If you don't see any number, type none or click Skip / Can't See.",
    instStep5: "You have 8 seconds per plate. If the timer runs out, the test will automatically advance.",
    checklistTitle: "Pre-Test Calibration Checklist",
    checklistDesc: "Please verify each of the following settings to ensure the accuracy and reliability of your results.",
    checkBrightnessLabel: "Screen brightness is set to a normal level (recommend 50%+)",
    checkBrightnessDesc: "Low brightness might hide subtle color contrasts.",
    checkNightModeLabel: "Night mode / Warm colors filter is disabled",
    checkNightModeDesc: "Warm temperature shifts colors and invalidates testing profiles.",
    checkBlueLightLabel: "Blue light filter is disabled",
    checkBlueLightDesc: "Color distortion filters will severely skew results.",
    checkLightingLabel: "Room lighting is sufficient and glare-free",
    checkLightingDesc: "Harsh shadows or screen reflections can obscure plates.",
    checkTintedLensesLabel: "You are not wearing tinted glasses or color-correcting lenses",
    checkTintedLensesDesc: "Standard corrective glasses/contacts are fine; colored lenses are not.",
    
    // Test Page
    progressLabel: "Progress",
    progressPlateOf: "Plate {current} of {total}",
    timeUp: "Time's Up!",
    plateTypeSuffix: "plate",
    inputLabel: "What number do you see?",
    inputPlaceholder: "Enter digits (e.g. 12)",
    skipBtn: "Can't See / Skip",
    submitBtn: "Submit",
    
    // Results Page
    resultTitle: "Screening Outcome",
    resultConfidenceLabel: "Consistency Confidence",
    resultConfidenceDesc: "Higher percentages indicate responses closely matching a specific color vision profile.",
    resultProfileBreakdown: "Profile Compatibility Breakdowns",
    resultExplanationTitle: "Clinical Explanation",
    resultRecommendationTitle: "Recommended Action",
    resultRetakeBtn: "Retake Color Test",
    normalVisionMatch: "Normal Vision Match",
    protanVisionMatch: "Protan Vision Match",
    deutanVisionMatch: "Deutan Vision Match",
    resultSummaryTitle: "Summary",
    resultDailyImpactTitle: "Daily Life Impact",
    resultBreakdownTitle: "Plate-by-Plate Breakdown",
    resultBreakdownDesc: "See how your answers compare to the standard response profiles for each plate.",
    plateLabel: "Plate {id}",
    yourAnswerLabel: "Your Answer",
    expectedNormalLabel: "Normal Vision",
    expectedProtanLabel: "Protan (Red-Weak)",
    expectedDeutanLabel: "Deutan (Green-Weak)",
    matchNormal: "Matches Normal",
    matchProtan: "Matches Protan",
    matchDeutan: "Matches Deutan",
    matchNone: "No Match",
    skippedLabel: "Skipped / Empty",
  },
  id: {
    // Navigation/General
    medicalDisclaimerTitle: "Pernyataan Medis",
    medicalDisclaimerText: "Tes ini ditujukan untuk tujuan penyaringan saja dan bukan pengganti pemeriksaan mata profesional. Hasil dapat dipengaruhi oleh kualitas layar, kalibrasi warna, kondisi pencahayaan, dan faktor visual individu.",
    backToHome: "Kembali ke Beranda",
    startScreening: "Mulai Tes",
    
    // Homepage
    freeScreening: "Penyaringan Ilmiah Gratis",
    heroTitle: "Pahami Visi Warna Anda dalam Hitungan Menit",
    heroSubtitle: "Identifikasi potensi defisiensi warna merah-hijau dengan tes ala Ishihara yang deterministik. Dapatkan wawasan tentang profil visual Protan (lemah merah) dan Deutan (lemah hijau).",
    startCta: "Mulai Tes Visi Warna",
    cvdSimTitle: "Simulator Persepsi Buta Warna (CVD)",
    normalVision: "Visi Normal",
    protanopia: "Protanopia",
    deuteranopia: "Deuteranopia",
    tritanopia: "Tritanopia",
    howCvdSeeTitle: "Bagaimana Orang dengan Defisiensi Warna Melihat Warna",
    howCvdSeeDesc: "Defisiensi penglihatan warna terjadi ketika satu atau lebih sel kerucut sensor warna di retina tidak ada, tidak berfungsi, atau bergeser sensitivitas spektralnya. Protanopia memengaruhi kerucut merah, Deuteranopia memengaruhi kerucut hijau, dan Tritanopia memengaruhi kerucut biru.",
    protanLabel: "Defisiensi Protan (Kelemahan Merah)",
    protanDesc: "Sensitivitas cahaya merah berkurang. Merah dapat tampak hitam atau abu-abu gelap, dan oranye, kuning, dan hijau dapat terlihat seperti rona kuning yang seragam.",
    deutanLabel: "Defisiensi Deutan (Kelemahan Hijau)",
    deutanDesc: "Sensitivitas hijau berkurang. Mirip dengan Protanopia, warna hijau, merah, dan cokelat dapat tumpang tindih, menjadikan tes Ishihara sebagai standar skrining utama.",
    tritanLabel: "Defisiensi Tritan (Kelemahan Biru)",
    tritanDesc: "Kondisi sangat langka yang memengaruhi sel kerucut biru. Biru terlihat kehijauan, dan kuning terlihat merah muda atau ungu.",
    
    // Instructions
    instTitle: "Petunjuk Tes",
    instSubtitle: "Harap baca instruksi ini secara menyeluruh sebelum memulai skrining visi warna.",
    instProcTitle: "Prosedur Pengujian:",
    instStep1: "Anda akan diperlihatkan 14 pola pelat yang berbeda secara berurutan.",
    instStep2: "Sebuah angka tersembunyi di dalam titik-titik setiap pelat.",
    instStep3: "Ketik angka yang Anda lihat ke dalam kotak input lalu tekan Enter atau klik Submit.",
    instStep4: "Jika Anda tidak melihat angka apa pun, ketik none atau klik Lewati / Tidak Terlihat.",
    instStep5: "Anda memiliki waktu 8 detik per pelat. Jika pengukur waktu habis, tes akan otomatis lanjut ke pelat berikutnya.",
    checklistTitle: "Daftar Periksa Kalibrasi Sebelum Tes",
    checklistDesc: "Harap verifikasi setiap pengaturan berikut untuk memastikan keakuratan dan keandalan hasil Anda.",
    checkBrightnessLabel: "Kecerahan layar diatur ke tingkat normal (disarankan 50%+)",
    checkBrightnessDesc: "Kecerahan rendah dapat menyembunyikan kontras warna yang halus.",
    checkNightModeLabel: "Mode malam / Filter warna hangat dinonaktifkan",
    checkNightModeDesc: "Suhu warna hangat menggeser warna asli dan membatalkan keakuratan tes.",
    checkBlueLightLabel: "Filter cahaya biru dinonaktifkan",
    checkBlueLightDesc: "Filter distorsi warna akan sangat memengaruhi hasil akhir.",
    checkLightingLabel: "Pencahayaan ruangan cukup dan bebas silau",
    checkLightingDesc: "Bayangan tajam atau pantulan cahaya pada layar dapat mengaburkan pelat tes.",
    checkTintedLensesLabel: "Anda tidak sedang menggunakan kacamata berwarna atau lensa kontak koreksi warna",
    checkTintedLensesDesc: "Kacamata/kontak lensa koreksi biasa diperbolehkan; lensa berwarna tidak diperbolehkan.",
    
    // Test Page
    progressLabel: "Kemajuan",
    progressPlateOf: "Pelat {current} dari {total}",
    timeUp: "Waktu Habis!",
    plateTypeSuffix: "pelat",
    inputLabel: "Angka berapa yang Anda lihat?",
    inputPlaceholder: "Masukkan angka (mis. 12)",
    skipBtn: "Tidak Terlihat / Lewati",
    submitBtn: "Kirim",
    
    // Results Page
    resultTitle: "Hasil Skrining",
    resultConfidenceLabel: "Tingkat Konsistensi",
    resultConfidenceDesc: "Persentase yang lebih tinggi menunjukkan respons yang sangat cocok dengan profil penglihatan warna tertentu.",
    resultProfileBreakdown: "Rincian Kompatibilitas Profil",
    resultExplanationTitle: "Penjelasan Klinis",
    resultRecommendationTitle: "Tindakan yang Disarankan",
    resultRetakeBtn: "Ulangi Tes Warna",
    normalVisionMatch: "Kecocokan Visi Normal",
    protanVisionMatch: "Kecocokan Visi Protan",
    deutanVisionMatch: "Kecocokan Visi Deutan",
    resultSummaryTitle: "Penjelasan Ringkas",
    resultDailyImpactTitle: "Dampak Kehidupan Sehari-hari",
    resultBreakdownTitle: "Analisis Jawaban per Pelat",
    resultBreakdownDesc: "Lihat perbandingan jawaban Anda dengan profil respon standar untuk setiap pelat.",
    plateLabel: "Pelat {id}",
    yourAnswerLabel: "Jawaban Anda",
    expectedNormalLabel: "Visi Normal",
    expectedProtanLabel: "Protan (Kelemahan Merah)",
    expectedDeutanLabel: "Deutan (Kelemahan Hijau)",
    matchNormal: "Cocok Normal",
    matchProtan: "Cocok Protan",
    matchDeutan: "Cocok Deutan",
    matchNone: "Tidak Cocok",
    skippedLabel: "Dilewati / Kosong",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations["en"], replace?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Komponen penyedia konteks (LanguageProvider) yang membungkus layout aplikasi.
 * Mengelola status pilihan bahasa (Inggris atau Indonesia) dan menyediakan fungsi
 * pembantu pemilihan lokal serta utilitas terjemahan dinamis.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // Pada saat komponen pertama kali dimuat, ambil preferensi bahasa pengguna dari local storage jika ada
  useEffect(() => {
    const saved = localStorage.getItem("cvd_test_lang") as Language | null;
    if (saved === "en" || saved === "id") {
      setLanguageState(saved);
    }
  }, []);

  /**
   * Memperbarui pilihan bahasa dan menyimpannya di local storage.
   * 
   * @param lang Kode bahasa tujuan ('en' atau 'id')
   */
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("cvd_test_lang", lang);
  };

  /**
   * Mengembalikan teks terjemahan berdasarkan kunci kamus lokal yang diberikan.
   * Mendukung substitusi variabel dinamis menggunakan kurung kurawal (misalnya, {current}).
   * 
   * @param key Identifikasi kunci untuk kata/kalimat terjemahan
   * @param replace Objek opsional yang berisi pasangan kunci-nilai variabel dinamis
   * @returns String teks hasil terjemahan
   */
  const t = (key: keyof typeof translations["en"], replace?: Record<string, string>): string => {
    const dict = translations[language];
    let text = dict[key] || translations["en"][key] || String(key);
    
    if (replace) {
      Object.entries(replace).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook React kustom untuk menggunakan atribut Konteks Bahasa.
 * Mengakses string terjemahan, fungsi pengubah bahasa, dan status pilihan aktif.
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
