"use client";

import React from "react";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

/**
 * Komponen Header yang dirender secara global di bagian atas layout halaman.
 * Menampilkan identitas merek aplikasi dan pemilih bahasa LanguageSwitcher.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-md dark:border-zinc-800/40 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-5xl h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          {/* Logo Icon */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-red-500 via-green-500 to-blue-500 p-[2px]">
            <div className="h-full w-full rounded-[6px] bg-white dark:bg-zinc-900 flex items-center justify-center font-bold text-xs tracking-tighter text-zinc-900 dark:text-white">
              C
            </div>
          </div>
          <span className="font-bold text-sm tracking-tight text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            VisionScreen
          </span>
        </Link>
        
        <LanguageSwitcher />
      </div>
    </header>
  );
}
