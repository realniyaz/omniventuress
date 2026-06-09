"use client";

import React from "react";
import { ArrowLeft, FileText, CheckCircle2, Shield, Scale, HelpCircle } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";

const termsSections = [
  {
    icon: Shield,
    title: "1. Acceptance of Terms",
    desc: "By accessing, browsing, or interacting with the digital assets, consultation portals, and service layers of Omni Venturess, you validate and agree to be legally bound by these Terms of Service. If you do not agree to these structural boundaries, you must immediately terminate platform utilization."
  },
  {
    icon: FileText,
    title: "2. Scope of Advisory Services",
    desc: "Omni Venturess coordinates integrated corporate optimizations across frameworks including Business Consulting, Compliance, Taxation, Business Loans structuring, and Import/Export regularizations. All final commercial deliverables, milestones, and payment matrices will be governed exclusively by separate, explicit Master Service Agreements (MSA) signed directly between entities."
  },
  {
    icon: Scale,
    title: "3. User Responsibilities & Data Inputs",
    desc: "When utilizing our interactive data input forms, chat modules, or WhatsApp redirection gateways, you guarantee that all metrics, client names, email addresses, and phone parameters provided are authentic and legally yours. You are entirely responsible for ensuring that the data transmitted does not contain malicious macros or violate structural privacy laws."
  },
  {
    icon: CheckCircle2,
    title: "4. Intellectual Property Constraints",
    desc: "All custom UI design configurations, code snippets, vector paths, chart layout components, typography tokens, and branding logos hosted on this platform are the exclusive intellectual property of Omni Venturess. Code replication, interface scraping, or unapproved commercial extraction is strictly prohibited."
  },
  {
    icon: HelpCircle,
    title: "5. Limitation of Liability",
    desc: "Omni Venturess, along with its corporate entities and advisory directors, shall not be held liable for any indirect, operational, fiscal, or data-driven compounding losses resulting from platform connectivity interruptions, external API routing failures (including third-party WhatsApp server dropouts), or localized processing delays."
  }
];

export default function TermsPage() {
  return (
    <div className="relative min-h-screen bg-slate-50/50 overflow-hidden font-sans">
      <Navbar/>
      {/* ================= BACKGROUND STYLING ================= */}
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
            <FileText className="h-5 w-5" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Service</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Last Updated: June 2026 · Omni Venturess
          </p>
        </div>

        {/* ================= CONTENT CONTENT: MESH MATRIX GRID ================= */}
        <div className="mt-12 space-y-6 animate-fade-in-up [animation-delay:200ms]">
          
          {termsSections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div 
                key={idx} 
                className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className="h-9 w-9 rounded-xl bg-blue-50/60 border border-blue-100/60 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">{section.title}</h3>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {section.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Governing Law Snippet */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            <h3 className="text-base font-bold tracking-tight mb-2">Governing Law & Jurisdiction</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              These Terms of Service are compiled under, and governed by, the native legal frameworks of India. Any litigation, operational disputes, or regulatory discrepancies relating to platform performance fall under the exclusive jurisdiction of the state courts located in Mumbai, Maharashtra.
            </p>
          </div>

          {/* Legal Note Footer Summary */}
          <p className="text-xs font-semibold text-slate-400 text-center pt-6 tracking-wide">
            If you have questions regarding these operational parameters, connect with our compliance division directly at info@omniventuress.com.
          </p>

        </div>

      </div>
      <Footer/>
    </div>
  );
}