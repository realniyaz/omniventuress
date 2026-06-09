"use client";

import React from "react";
import { Check, Briefcase, LineChart, Cpu, Coins } from "lucide-react";

const valueProps = [
  "Senior advisors, not generic account managers",
  "Outcome-linked engagements with clear milestones",
  "30+ funding & compliance partnerships",
];

const ecosystemNodes = [
  { 
    label: "Business", 
    icon: Briefcase, 
    positionStyle: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150px] sm:-translate-y-[180px]" 
  },
  { 
    label: "Finance", 
    icon: Coins, 
    positionStyle: "top-1/2 left-1/2 translate-x-[90px] sm:translate-x-[120px] -translate-y-1/2" 
  },
  { 
    label: "Technology", 
    icon: Cpu, 
    positionStyle: "top-1/2 left-1/2 -translate-x-1/2 translate-y-[40px] sm:translate-y-[60px]" 
  },
  { 
    label: "Growth", 
    icon: LineChart, 
    positionStyle: "top-1/2 left-1/2 -translate-x-[200px] sm:-translate-x-[240px] -translate-y-1/2" 
  },
];

export default function Partner() {
  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: VALUE PROPOSITION ================= */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-bold text-blue-600 tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full inline-block">
                Why Omni Venturess
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                One partner for every <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-cyan-400">
                  business need
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              From funding and compliance to technology and business growth, Omni Venturess provides an integrated ecosystem of services under one roof — so you stop juggling vendors and start compounding outcomes.
            </p>

            {/* Checklist */}
            <div className="space-y-3.5 pt-2">
              {valueProps.map((prop, idx) => (
                <div key={idx} className="flex items-center gap-3 group">
                  <div className="h-5 w-5 rounded-full bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 shadow-2xs group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                    {prop}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: ANIMATED DIAMOND ECOSYSTEM ================= */}
          <div className="lg:col-span-7 flex items-center justify-center w-full">
            <div className="relative w-full max-w-[340px] h-[340px] sm:max-w-[420px] sm:h-[420px] flex items-center justify-center">
              
              {/* Center Core Radar Node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
                <div className="h-5 w-5 rounded-full bg-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-400/50 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 [animation-duration:2s]"></span>
                </div>
              </div>

              {/* Symmetrical Vector Canvas Layer with Revolving Traveling Pulse */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-12">
                <svg className="w-full h-full overflow-visible opacity-90" viewBox="0 0 100 100">
                  {/* Background Track Line */}
                  <polygon 
                    points="50,0 100,50 50,100 0,50" 
                    fill="none" 
                    stroke="#e2e8f0" 
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {/* High-End Traveling Pulse Light Ray (Revolving Loop Effect) */}
                  <polygon 
                    points="50,0 100,50 50,100 0,50" 
                    fill="none" 
                    stroke="url(#pulseGradient)" 
                    strokeWidth="2"
                    strokeDasharray="16 84"
                    className="animate-[dash_4s_linear_infinite]"
                  />
                  <defs>
                    <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="50%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* ================= CARD LAYERING ENGINE ================= */}
              <div className="absolute inset-0">
                {ecosystemNodes.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.label}
                      className={`absolute bg-white/95 border border-slate-100/80 rounded-2xl flex flex-col items-center justify-center text-center shadow-md shadow-slate-200/30 group transition-all duration-300 w-[110px] h-[110px] sm:w-[125px] sm:h-[125px] z-20 overflow-hidden ${node.positionStyle}`}
                    >
                      {/* Premium Shimmer Border on Hover */}
                      <div className="absolute inset-0 border border-transparent rounded-2xl group-hover:bg-gradient-to-r group-hover:from-blue-500/20 group-hover:to-cyan-400/20 pointer-events-none transition-all duration-300" />
                      
                      {/* Card Content Wrapper */}
                      <div className="relative z-10 flex flex-col items-center justify-center">
                        {/* Blinking Glow Active Effect applied to Icon Frame */}
                        <div className="h-10 w-10 rounded-xl bg-blue-50/50 text-blue-900 border border-blue-100/60 flex items-center justify-center mb-2 transition-all duration-300 group-hover:animate-[pulse_1s_ease-in-out_infinite] group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                          <Icon className="h-5 w-5" />
                        </div>
                        
                        {/* Node Label */}
                        <span className="text-xs font-bold text-slate-800 tracking-tight transition-colors duration-300 group-hover:text-blue-600">
                          {node.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* ============================================================= */}

        </div>
      </div>
      
      {/* Injecting Tailwind v4 Keyframe Extension for the SVG Traveling Dash Track directly into scope */}
      <style jsx global>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </section>
  );
}