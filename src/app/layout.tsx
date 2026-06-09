import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import MobileStickyActions from "@/components/ui/mobile-sticky-actions";
import OmniAssistant from "@/components/ui/omni-assistant"; // 1. Import assistant file safely here

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omni Venturess | Integrated Consulting Partner",
  description: "Transforming businesses through integrated consulting architecture across technology, financial restructuring, compliance, and global trade operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}>
      <body className="bg-white text-slate-900 selection:bg-blue-500/10 selection:text-blue-600">
        {children}
        
        <MobileStickyActions />
        
        {/* 2. Place it here so it mounts overlay logic on top of all section vectors cleanly */}
        <OmniAssistant />
      </body>
    </html>
  );
}