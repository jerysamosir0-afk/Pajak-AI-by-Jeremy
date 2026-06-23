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
  title: "Pajak AI by Jeremy — Asisten Pajak Indonesia untuk UMKM",
  description:
    "Hitung PPh 21, PPh Badan, PPN, dan konsultasi pajak Indonesia menggunakan AI Gemini. Gratis untuk UMKM dan freelancer.",
  keywords: [
    "pajak indonesia",
    "PPh 21",
    "PPN",
    "UMKM",
    "kalkulator pajak",
    "konsultasi pajak",
    "Gemini AI",
  ],
  authors: [{ name: "Jeremy" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
