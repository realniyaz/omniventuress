"use client";

import React from "react";
import { ArrowUpRight, TrendingUp, DollarSign, Wallet, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-36 pb-20 flex items-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-slate-50),_var(--color-white))]"
    >
      {/* ================= BACKGROUND ARCHITECTURE ================= */}
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none -z-20" />
      
      {/* High-End Ambient Soft Glow Rings */}
      <div className="absolute top-0 right-[-10%] w-[60rem] h-[60rem] bg-gradient-radial from-blue-100/50 via-cyan-50/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-[20%] left-[-5%] w-[45rem] h-[45rem] bg-gradient-radial from-indigo-50/40 via-blue-50/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: TYPOGRAPHY & CTAs ================= */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 [animation-fill-mode:both]">
            
            {/* Location Tag - Slide In Entry */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-xs border border-slate-200/60 rounded-full px-3.5 py-1.5 shadow-xs animate-fade-in-up [animation-delay:100ms]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <p className="text-xs font-semibold text-slate-600 tracking-wide">
                Mumbai · <span className="font-normal text-slate-500">Trusted by 100+ businesses</span>
              </p>
            </div>

            {/* Giant Dynamic Header - Staggered Entry */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] text-balance animate-fade-in-up [animation-delay:300ms]">
              Transforming <br />
              Businesses Through <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-blue-900 to-blue-700">
                Technology,
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-cyan-400">
                Finance & Strategy
              </span>
            </h1>

            {/* Sub-headline Text */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed animate-fade-in-up [animation-delay:500ms]">
              Omni Venture<span className="font-semibold text-slate-800">ss</span> helps startups, SMEs, and enterprises unlock exponential growth through tailored business consulting, data-driven financial solutions, digital transformation, and global trade support.
            </p>

            {/* Dynamic Interactive Action Elements */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-in-up [animation-delay:700ms]">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-blue-600 text-white font-medium px-7 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg shadow-slate-950/10 hover:scale-[1.02]"
              >
                Book Consultation
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center font-semibold text-slate-700 hover:text-slate-950 px-6 py-4 rounded-full border border-slate-200/80 bg-white/60 backdrop-blur-xs hover:bg-slate-100/80 transition-all shadow-xs"
              >
                Explore Offerings
              </a>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: INTERACTIVE DASHBOARD GRAPHICS ================= */}
          <div className="lg:col-span-6 relative w-full h-[480px] sm:h-[550px] flex items-center justify-center mt-10 lg:mt-0 animate-fade-in-up [animation-delay:900ms]">
            
            {/* Main Center Chart Card with Floating Micro-Animation */}
            <div className="absolute top-12 left-4 sm:left-12 w-[88%] sm:w-[380px] md:w-[440px] bg-white rounded-2xl border border-slate-100/80 shadow-premium p-5 sm:p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl z-20 hover:-translate-y-1 animate-pulse-slow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Growth</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                    ₹4.28Cr
                    <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                      <TrendingUp className="h-3 w-3" /> +24.6%
                    </span>
                  </h3>
                </div>
                <div className="h-8 w-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500">
                  <TrendingUp className="h-4 w-4" />
                </div>
              </div>

              {/* Dynamic Vector Path Drawing Graphic */}
              <div className="h-32 w-full mt-6 relative">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Fill Polygon Area */}
                  <path d="M 0 35 Q 15 28, 25 30 T 50 18 T 75 12 T 100 5 L 100 40 L 0 40 Z" fill="url(#chartGradient)" />
                  {/* Outer Main Stroke Path */}
                  <path d="M 0 35 Q 15 28, 25 30 T 50 18 T 75 12 T 100 5" fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-1000" />
                  
                  {/* Vector Intersections */}
                  <circle cx="50" cy="18" r="2" fill="#3b82f6" className="animate-ping" />
                  <circle cx="50" cy="18" r="1.5" fill="#3b82f6" />
                  <circle cx="100" cy="5" r="2.5" fill="#0ea5e9" />
                </svg>
                
                {/* Horizontal Axis Matrix */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] font-semibold text-slate-400 pt-2 border-t border-slate-100">
                  <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q1'26</span>
                </div>
              </div>
            </div>

            {/* Floating Top-Right Mini Widget ("Funding Secured") */}
            <div className="absolute top-0 right-4 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-100 shadow-xl p-4 w-[160px] sm:w-[190px] z-30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-white">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-6 w-6 rounded-md bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <Wallet className="h-3.5 w-3.5" />
                </div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Funding</span>
              </div>
              <h4 className="text-xl font-black text-slate-900">₹50Cr+</h4>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full w-[78%] rounded-full"></div>
              </div>
            </div>

            {/* Floating Bottom Center Mini Widget ("Global Trade") */}
            <div className="absolute bottom-2 left-2 sm:left-14 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-100 shadow-xl p-4 w-[170px] sm:w-[200px] z-30 transition-all duration-500 hover:translate-y-[-6px] hover:shadow-2xl hover:bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                    <DollarSign className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Global Trade</span>
                </div>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-100/70 px-1.5 py-0.5 rounded-xs uppercase tracking-wide">Live</span>
              </div>
              
              {/* Micro Arc Canvas */}
              <div className="h-10 w-full flex items-end justify-center pb-1">
                <svg className="w-24 h-8 overflow-visible" viewBox="0 0 50 20">
                  <path d="M 5 20 A 20 20 0 0 1 45 20" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3,3" />
                  <path d="M 5 20 A 20 20 0 0 1 32 6" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
                  <circle cx="32" cy="6" r="2.5" fill="#3b82f6" />
                </svg>
              </div>
            </div>

            {/* Float Highlight Badge */}
            <div className="absolute bottom-20 right-2 sm:right-10 bg-slate-900 text-white shadow-xl rounded-full py-2.5 px-4 flex items-center gap-2 z-30 transition-transform duration-300 hover:scale-105 animate-bounce [animation-duration:3.5s]">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 fill-cyan-400" />
              <span className="text-xs font-bold tracking-wide">AI Insights · 14 new</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}