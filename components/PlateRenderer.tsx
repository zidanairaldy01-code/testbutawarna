import React from "react";
import { Dot } from "../data/plates";

interface PlateRendererProps {
  dots: Dot[];
  size?: number;
}

/**
 * Komponen untuk merender pelat tes visi warna berbasis SVG secara deterministik.
 * Setiap titik (dot) dirender sesuai data koordinat, radius, dan warna dari dataset pelat.
 * Mendukung animasi hover pada setiap titik untuk tampilan yang interaktif.
 *
 * @param dots  Array objek Dot berisi koordinat x, y, radius, dan warna setiap titik.
 * @param size  Ukuran lebar dan tinggi area pelat dalam piksel (default 320).
 */
export default function PlateRenderer({ dots, size = 320 }: PlateRendererProps) {
  return (
    <div 
      className="relative flex items-center justify-center rounded-3xl bg-zinc-50 p-6 shadow-inner ring-1 ring-zinc-200/50 dark:bg-zinc-900/50 dark:ring-zinc-800/50"
      style={{ width: size + 48, height: size + 48 }}
    >
      {/* Base Plate Shadow Outer Wrapper */}
      <div 
        className="relative overflow-hidden rounded-full bg-white shadow-lg ring-4 ring-white dark:bg-zinc-950 dark:ring-zinc-900"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full select-none"
          aria-hidden="true"
        >
          {/* Main Background Circle */}
          <circle cx="150" cy="150" r="148" fill="#F4F4F5" className="dark:fill-zinc-900/40" />
          
          {/* Render setiap titik (dot) pelat berdasarkan data koordinat dan warna */}
          {dots.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={dot.radius}
              fill={dot.color}
              className="transition-all duration-300 ease-out hover:scale-125 hover:brightness-110 cursor-pointer origin-center"
              style={{
                transformOrigin: `${dot.x}px ${dot.y}px`,
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
