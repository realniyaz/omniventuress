"use client";

import React from "react";
import { ShieldCheck, FileText, Scale } from "lucide-react";
import Link from "next/link";

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Business Consulting", href: "#services" },
  { label: "Compliance & Taxation", href: "#services" },
  { label: "Business Loans", href: "#services" },
  { label: "Digital Transformation", href: "#services" },
  { label: "Import & Export", href: "#services" },
];

export default function Footer() {
  
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="bg-[#020617] text-slate-400 border-t border-slate-900/60 pt-20 pb-8 relative overflow-hidden">
      
      {/* ================= 🌌 AMBIENT BLUISH BACKGROUND GLOWS ================= */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute bottom-0 right-[-10%] w-[40rem] h-[40rem] bg-gradient-radial from-blue-900/20 via-cyan-900/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-[-10%] w-[35rem] h-[35rem] bg-gradient-radial from-indigo-900/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      
      {/* Fine Grid Pattern overlay for depth consistency */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= 📊 TOP MATRIX COLUMN GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-slate-900/80">
          
          {/* Brand Info Frame Node */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3 select-none">
              {/* Perfectly balanced client image logo integration frame */}
              <div className="h-8 w-8 rounded-lg bg-[#030a21] overflow-hidden flex items-center justify-center border border-slate-800 shadow-md shadow-slate-950/50">
                <img 
                  src="/logo.png" 
                  alt="Omni Venturess Corporate Logo" 
                  className="h-full w-full object-cover" 
                />
              </div>
              <span className="text-base font-extrabold text-white tracking-tight sm:text-lg">
                Omni <span className="text-blue-500 font-black">Venturess</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed max-w-sm">
              An integrated consulting partner for business, finance, technology and global trade. Headquartered in Mumbai, serving clients across India and beyond.
            </p>
          </div>

          {/* Company Links Segment */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-black text-blue-400 tracking-widest uppercase bg-blue-950/40 border border-blue-900/30 px-2.5 py-1 rounded-md inline-block">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollToSection(e, link.href)}
                    className="text-xs sm:text-sm font-semibold hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links Segment */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-black text-blue-400 tracking-widest uppercase bg-blue-950/40 border border-blue-900/30 px-2.5 py-1 rounded-md inline-block">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollToSection(e, link.href)}
                    className="text-xs sm:text-sm font-semibold hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Node Segment */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-black text-blue-400 tracking-widest uppercase bg-blue-950/40 border border-blue-900/30 px-2.5 py-1 rounded-md inline-block">
              Contact
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-semibold text-slate-400">
              <li className="leading-relaxed text-slate-300">
                Andheri West, Mumbai – 400053
              </li>
              <li>
                <a href="mailto:info@omniventuress.com" className="hover:text-white transition-colors block font-medium">
                  info@omniventuress.com
                </a>
              </li>
              <li>
                <a href="tel:+918452050941" className="hover:text-blue-400 transition-colors block text-white font-bold tracking-tight">
                  +91 84520 50941
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ================= ⚖️ BOTTOM BAR: COPYRIGHT & POLICIES ================= */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-bold tracking-wide">
          
          {/* Copyright String */}
          <div className="text-slate-600 order-2 md:order-1 text-center md:text-left font-medium">
            &copy; 2026 Omni Venturess. All rights reserved.
          </div>

          {/* Optimized Next.js Client Link Router Targets */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 order-1 md:order-2 text-slate-400">
            <Link href="/privacy-policy" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1 group">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
              <span>Privacy Policy</span>
            </Link>
            <Link href="/terms" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1 group">
              <FileText className="h-3.5 w-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
              <span>Terms of Service</span>
            </Link>
            <Link href="/disclaimer" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1 group">
              <Scale className="h-3.5 w-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
              <span>Disclaimer</span>
            </Link>
            <span className="text-slate-800 hidden sm:inline-block">|</span>
            <span className="text-slate-500 font-semibold">Mumbai - India</span>
          </div>

        </div>

      </div>
    </footer>
  );
}