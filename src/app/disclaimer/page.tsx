"use client";

import React from "react";
import { ArrowLeft, Scale, AlertTriangle, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";

export default function DisclaimerPage() {
  return (
    <div className="relative min-h-screen bg-slate-50/50 overflow-hidden font-sans">
      <Navbar/>
      {/* ================= BACKGROUND STYLING BACKGROUNDS ================= */}
      {/* Dynamic Background Mesh Grid matching the landing page context */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      
      {/* Ambient Soft Glow Rings */}
      <div className="absolute top-0 right-[-10%] w-[50rem] h-[50rem] bg-gradient-radial from-blue-100/30 via-cyan-50/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-[-5%] w-[40rem] h-[40rem] bg-gradient-radial from-indigo-50/30 via-blue-50/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ================= HEADER AREA ================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 relative z-10">
        
        {/* Back Link Button */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 uppercase tracking-widest transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>

        {/* Section Heading Titles */}
        <div className="space-y-4 animate-fade-in-up">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shadow-sm">
            <Scale className="h-5 w-5" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Legal <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Disclaimer</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Last Updated: June 2026 · Omni Venturess
          </p>
        </div>

        {/* ================= CONTENT CONTENT: MESH MATRIX GRID ================= */}
        <div className="mt-12 space-y-6 animate-fade-in-up [animation-delay:200ms]">
          
          {/* Box 1: Core Professional Nature Disclaimer */}
          <div className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex gap-4 items-start">
              <div className="h-9 w-9 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">No Professional-Client Relationship</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                  The content components, case analytics, predictive vectors, and processing text blocks displayed across this digital portal are structured entirely for educational and general informational utility. Transmission or receipt of these guidelines does not constitute, formulate, or finalize an explicit advisory or professional consulting framework. 
                </p>
              </div>
            </div>
          </div>

          {/* Box 2: Financial & Risk Structuring Parameters */}
          <div className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex gap-4 items-start">
              <div className="h-9 w-9 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Scale className="h-4 w-4" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">Financial & Investment Advisory Boundary</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                  Omni Venturess is not a registered banking system or formal investment manager asset firm under legal government oversight bodies. Any parameters relating to corporate loans, capital lines, or investment structuring variables represent structural routing optimizations provided in partnership with authorized banking lenders. Past metrics are not structural predictors of duplicate future compounding success.
                </p>
              </div>
            </div>
          </div>

          {/* Box 3: Accuracy Boundaries */}
          <div className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex gap-4 items-start">
              <div className="h-9 w-9 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">Information Sourcing & Accuracy Accuracy</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                  While our core engineering team strives constantly to verify code updates, taxation percentages (GST/ROC parameters), and legal validation documents, legal rules change quickly. All calculations and inputs are provided "as-is" without explicit guarantees of absolute accuracy or uninterrupted server platform availability.
                </p>
              </div>
            </div>
          </div>

          {/* Box 4: Third-Party External Triggers */}
          <div className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex gap-4 items-start">
              <div className="h-9 w-9 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <HelpCircle className="h-4 w-4" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">External Communications & Routing</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                  Submitting communication strings through our interactive data input frameworks forms an outbound external routing request. Clicking any contact form link shifts communication channels straight to custom third-party platforms (like WhatsApp API servers). We bear no operational responsibility for network errors, hardware tracking breaches, or remote software connection interruptions outside our immediate workspace environment.
                </p>
              </div>
            </div>
          </div>

          {/* Legal Note Footer Summary */}
          <p className="text-xs font-semibold text-slate-400 text-center pt-6 tracking-wide">
            By interacting further with this platform layout, you validate and accept these legal constraints. For personal inquiries regarding specific legal contracts, reach out directly via our contact details.
          </p>

        </div>

      </div>
      <Footer/>
    </div>
  );
}