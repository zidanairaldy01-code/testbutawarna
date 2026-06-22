import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Color Blind Test | Online Ishihara Color Vision Screening",
  description: "Screen for red-green color vision deficiencies (Protanopia, Deuteranopia) with our scientifically-informed online Ishihara color plate test. Simple, deterministic, and accurate.",
  keywords: [
    "Color Blind Test",
    "Online Color Vision Test",
    "Ishihara Test Online",
    "Color Blindness Screening",
    "Protanopia Test",
    "Deuteranopia Test"
  ],
  openGraph: {
    title: "Color Blind Test | Online Ishihara Color Vision Screening",
    description: "Determine if you have red-green color vision deficiency in minutes with our free, deterministic Ishihara plate screening tool.",
    type: "website",
  }
};

import { LanguageProvider } from "@/lib/LanguageContext";
import Header from "@/components/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
