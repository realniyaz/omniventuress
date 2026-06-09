"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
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
    <div
      className={`fixed left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-6 lg:px-8 ${
        isScrolled ? "top-4" : "top-6"
      }`}
    >
      <nav
        className={`max-w-7xl mx-auto rounded-full transition-all duration-500 border ${
          isScrolled
            ? "bg-gradient-to-r from-blue-50/70 via-slate-50/80 to-cyan-50/70 backdrop-blur-md border-blue-200/40 shadow-lg shadow-blue-900/5 py-2"
            : "bg-gradient-to-r from-blue-100/30 via-white/40 to-cyan-100/20 backdrop-blur-xs border-white/60 py-3"
        }`}
      >
        <div className="px-6 sm:px-8 flex items-center justify-between h-14">
          
          {/* ================= 🚀 PERFECTLY INTEGRATED BRAND LOGO ================= */}
          <a 
            href="#home" 
            onClick={(e) => handleScrollToSection(e, "#home")}
            className="flex items-center gap-3 group select-none cursor-pointer"
          >
            {/* Logo Graphic Container */}
            <div className="h-9 w-9 rounded-lg bg-[#030a21] overflow-hidden flex items-center justify-center shadow-md shadow-slate-950/10 group-hover:scale-[1.02] transition-transform duration-300">
              <img 
                src="/logo.png" 
                alt="Omni Venturess Icon" 
                className="h-full w-full object-cover" 
              />
            </div>

            {/* Typography Identity Linked Inline */}
            <span className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg flex items-center gap-0.5">
              Omni <span className="text-blue-600 font-black ml-1">Venturess</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors relative after:absolute after:bottom-[-4px] after:left-1/2 after:h-[2px] after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all after:duration-300 after:-translate-x-1/2"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA Action Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, "#contact")}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-slate-950 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm shadow-blue-500/10 hover:scale-[1.03]"
            >
              Book Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Interactive Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-full inline-flex items-center justify-center text-blue-900 hover:text-blue-600 hover:bg-blue-50/50 transition-colors focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bluish Glass Drawer Panel */}
      <div
        className={`md:hidden absolute left-4 right-4 mt-2 max-w-7xl mx-auto bg-gradient-to-b from-blue-50/90 to-white/95 backdrop-blur-xl border border-blue-100/80 rounded-3xl shadow-xl shadow-blue-900/5 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible pointer-events-none"
        }`}
      >
        <div className="p-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollToSection(e, link.href)}
              className="block px-4 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:text-blue-600 hover:bg-blue-50/40 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, "#contact")}
              className="flex w-full items-center justify-center gap-2 bg-blue-600 text-white text-sm font-bold py-3 rounded-2xl shadow-md shadow-blue-500/10"
            >
              Book Consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}