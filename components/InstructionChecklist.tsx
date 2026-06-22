import React, { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";

interface InstructionChecklistProps {
  onCompleteChange: (isComplete: boolean) => void;
}

/**
 * Komponen daftar periksa kalibrasi sebelum memulai tes.
 * Pengguna harus mencentang semua item sebelum tombol mulai tes diaktifkan.
 * Item daftar periksa diterjemahkan sesuai bahasa aktif.
 *
 * @param onCompleteChange Callback yang dipanggil setiap kali status kelengkapan daftar berubah.
 *                         Mengirimkan nilai `true` jika semua item sudah dicentang.
 */
export default function InstructionChecklist({ onCompleteChange }: InstructionChecklistProps) {
  const { t } = useLanguage();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const checklistItems = [
    {
      id: "brightness",
      label: t("checkBrightnessLabel"),
      description: t("checkBrightnessDesc"),
    },
    {
      id: "nightMode",
      label: t("checkNightModeLabel"),
      description: t("checkNightModeDesc"),
    },
    {
      id: "blueLight",
      label: t("checkBlueLightLabel"),
      description: t("checkBlueLightDesc"),
    },
    {
      id: "lighting",
      label: t("checkLightingLabel"),
      description: t("checkLightingDesc"),
    },
    {
      id: "tintedLenses",
      label: t("checkTintedLensesLabel"),
      description: t("checkTintedLensesDesc"),
    },
  ];

  /**
   * Menangani perubahan status checkbox pada setiap item daftar.
   * Memperbarui state dan memeriksa apakah semua item sudah dicentang.
   *
   * @param id ID unik item daftar yang diubah statusnya.
   */
  const handleCheckboxChange = (id: string) => {
    const updated = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(updated);
    
    // Periksa apakah semua item sudah dicentang, lalu kirim hasilnya ke parent
    const allChecked = checklistItems.every((item) => updated[item.id]);
    onCompleteChange(allChecked);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {t("checklistTitle")}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t("checklistDesc")}
      </p>
      
      <div className="divide-y divide-zinc-200/60 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:divide-zinc-800/60 dark:border-zinc-800 dark:bg-zinc-900/50">
        {checklistItems.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-start gap-4 p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
          >
            <div className="flex h-5 items-center">
              <input
                id={`check-${item.id}`}
                type="checkbox"
                checked={!!checkedItems[item.id]}
                onChange={() => handleCheckboxChange(item.id)}
                className="h-5 w-5 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
                {item.label}
              </span>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
