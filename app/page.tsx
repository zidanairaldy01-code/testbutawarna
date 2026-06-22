"use client";

import React, { useState } from "react";
import Link from "next/link";
import DisclaimerCard from "../components/DisclaimerCard";
import { useLanguage } from "../lib/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<"normal" | "protanopia" | "deuteranopia" | "tritanopia">("normal");

  const SIMULATION_COLORS = [
    { hex: "#EF4444", label: t("normalVision") === "Normal Vision" ? "Red" : "Merah" },
    { hex: "#F97316", label: t("normalVision") === "Normal Vision" ? "Orange" : "Oranye" },
    { hex: "#F59E0B", label: t("normalVision") === "Normal Vision" ? "Yellow" : "Kuning" },
    { hex: "#10B981", label: t("normalVision") === "Normal Vision" ? "Green" : "Hijau" },
    { hex: "#3B82F6", label: t("normalVision") === "Normal Vision" ? "Blue" : "Biru" },
    { hex: "#8B5CF6", label: t("normalVision") === "Normal Vision" ? "Purple" : "Ungu" },
    { hex: "#EC4899", label: t("normalVision") === "Normal Vision" ? "Pink" : "Merah Muda" },
    { hex: "#6B7280", label: t("normalVision") === "Normal Vision" ? "Gray" : "Abu-abu" },
  ];

  const filterStyle = activeFilter !== "normal" ? { filter: `url(#${activeFilter})` } : {};

  return (
    <div className="flex-1 bg-zinc-50 font-sans text-zinc-900 transition-colors duration-300 dark:bg-black dark:text-zinc-50">
      
      {/* SVG Color Blindness Filters Definition */}
      <svg className="hidden">
        <defs>
          <filter id="protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567, 0.433, 0, 0, 0
                      0.558, 0.442, 0, 0, 0
                      0,     0.242, 0.758, 0, 0
                      0,     0,     0,     1, 0"
            />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625, 0.375, 0, 0, 0
                      0.7,   0.3,   0, 0, 0
                      0,     0.3,   0.7, 0, 0
                      0,     0,     0,   1, 0"
            />
          </filter>
          <filter id="tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95,  0.05,  0, 0, 0
                      0,     0.433, 0.567, 0, 0
                      0,     0.475, 0.525, 0, 0
                      0,     0,     0,     1, 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Hero Section */}
      <main className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col items-center gap-12 text-center lg:flex-row lg:text-left">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-600/10 dark:bg-emerald-950/30 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t("freeScreening")}
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-[1.1] sm:leading-[1.1] md:leading-[1.1]">
              {t("heroTitle").split("Color Vision").map((part, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-clip-text text-transparent">{t("normalVision") === "Normal Vision" ? "Color Vision" : "Visi Warna"}</span>}
                  {part}
                </React.Fragment>
              ))}
            </h1>
            
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t("heroSubtitle")}
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/instructions"
                className="inline-flex h-14 items-center justify-center rounded-full bg-zinc-900 px-8 text-base font-semibold text-white shadow-xl transition-all duration-200 hover:bg-zinc-800 hover:shadow-2xl dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {t("startCta")}
              </Link>
            </div>
          </div>

          {/* Educational Plate Simulator card */}
          <div className="w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900/50">
            <h3 className="text-md font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-4">
              {t("cvdSimTitle")}
            </h3>
            
            {/* Swatches Container */}
            <div 
              className="grid grid-cols-4 gap-3 p-4 bg-zinc-50 rounded-2xl dark:bg-zinc-950 transition-all duration-300"
              style={filterStyle}
            >
              {SIMULATION_COLORS.map((color, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div
                    className="h-12 w-12 rounded-xl shadow-sm transition-transform duration-300 hover:scale-105"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                    {color.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Selector controls */}
            <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
              {(["normal", "protanopia", "deuteranopia", "tritanopia"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl py-2.5 font-semibold capitalize transition-all duration-200 ${
                    activeFilter === filter
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700/80"
                  }`}
                >
                  {filter === "normal"
                    ? t("normalVision")
                    : filter === "protanopia"
                    ? t("protanopia")
                    : filter === "deuteranopia"
                    ? t("deuteranopia")
                    : t("tritanopia")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Section: How People with CVD See Colors */}
        <section className="mt-24 space-y-8 border-t border-zinc-200 pt-16 dark:border-zinc-850">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">
              {t("howCvdSeeTitle")}
            </h2>
            <p className="max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t("howCvdSeeDesc")}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm dark:border-zinc-800/40 dark:bg-zinc-900/20">
              <h3 className="font-bold text-red-500">{t("protanLabel")}</h3>
              <p className="mt-2 leading-relaxed text-zinc-500 dark:text-zinc-400">
                {t("protanDesc")}
              </p>
            </div>
            
            <div className="rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm dark:border-zinc-800/40 dark:bg-zinc-900/20">
              <h3 className="font-bold text-emerald-500">{t("deutanLabel")}</h3>
              <p className="mt-2 leading-relaxed text-zinc-500 dark:text-zinc-400">
                {t("deutanDesc")}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm dark:border-zinc-800/40 dark:bg-zinc-900/20">
              <h3 className="font-bold text-blue-500">{t("tritanLabel")}</h3>
              <p className="mt-2 leading-relaxed text-zinc-500 dark:text-zinc-400">
                {t("tritanDesc")}
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer Wrapper */}
        <div className="mt-16">
          <DisclaimerCard />
        </div>
      </main>
    </div>
  );
}
