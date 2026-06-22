import React from "react";

interface DiagnosisBadgeProps {
  diagnosis: string;
}

/**
 * Komponen lencana diagnosis yang menampilkan kategori hasil tes secara visual.
 * Warna lencana berubah secara dinamis berdasarkan jenis diagnosis yang diterima:
 * - Hijau untuk visi normal
 * - Merah untuk defisiensi protan/deutan/merah-hijau
 * - Kuning untuk hasil yang tidak konklusif
 *
 * @param diagnosis String hasil diagnosis dari fungsi calculateDiagnosis.
 */
export default function DiagnosisBadge({ diagnosis }: DiagnosisBadgeProps) {
  let badgeStyles = "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300";
  let ringColor = "ring-zinc-600/10 dark:ring-zinc-400/20";
  
  // Tentukan gaya lencana berdasarkan kata kunci dalam string diagnosis
  if (diagnosis.includes("Normal") || diagnosis.includes("Visi Warna Normal")) {
    // Hasil normal: tampilkan lencana hijau
    badgeStyles = "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-900/30";
    ringColor = "ring-emerald-600/10";
  } else if (diagnosis.includes("Protan") || diagnosis.includes("Deutan") || diagnosis.includes("Red-Green") || diagnosis.includes("Merah-Hijau")) {
    // Kemungkinan defisiensi warna: tampilkan lencana merah
    badgeStyles = "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border border-red-200/60 dark:border-red-900/30";
    ringColor = "ring-red-600/10";
  } else if (diagnosis.includes("Inconclusive") || diagnosis.includes("Tidak Konklusif")) {
    // Hasil tidak meyakinkan: tampilkan lencana kuning/ambar
    badgeStyles = "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-200/60 dark:border-amber-900/30";
    ringColor = "ring-amber-600/10";
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ring-1 ${ringColor} ${badgeStyles}`}>
      <span className="h-1.5 w-1.5 rounded-full fill-current" style={{ backgroundColor: "currentColor" }} />
      {diagnosis}
    </span>
  );
}
