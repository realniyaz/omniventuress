"use client";

import React from "react";
import { ArrowLeft, Shield, Lock, Eye, CheckCircle2, FileWarning } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";

const privacySections = [
  {
    icon: Eye,
    title: "1. Information We Collect",
    desc: "We collect information you explicitly submit through our digital inquiry pathways. This includes your full name, business email address, phone number, company name, and specific requirement parameters. Additionally, our server platforms automatically monitor standard technical logs, such as localized IP addresses, device configuration variables, and navigation scroll timelines to polish user experience metrics."
  },
  {
    icon: Lock,
    title: "2. How We Utilize Your Data",
    desc: "Your data processing paths are restricted exclusively to operational fulfillment. We map your metrics to provide tailored data-driven business consultation roadmaps, process corporate finance inquiries, manage compliance requirements, and trigger direct data routing to our communication terminals (like our secure WhatsApp advisory lines)."
  },
  {
    icon: Shield,
    title: "3. Third-Party Routing & Redirection",
    desc: "Omni Venturess does not sell, lease, or distribute your corporate data matrices to random marketing networks. However, clicking our explicit interactive action elements (such as 'Submit on WhatsApp' or 'Book Consultation') relies on browser-level hooks to route your inputs safely into verified external servers managed by WhatsApp API gateways."
  },
  {
    icon: CheckCircle2,
    title: "4. Structural Data Security Standards",
    desc: "We leverage industry-standard security models to safeguard your files and metrics. Our infrastructure architecture incorporates SSL data-encryption wrapping, network protection blankets, and strictly controlled administrative workspace permissions to shield your parameters from data breaches or unapproved entry attempts."
  },
  {
    icon: FileWarning,
    title: "5. Cookies & Tracking Insights",
    desc: "Our frontend landing portal may employ micro-cookies and persistent data tokens to log structural interface actions, maintain system performance states, and verify text rendering smoothness across mobile devices. You retain complete freedom to override cookie logs inside your native browser settings."
  }
];

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-slate-50/50 overflow-hidden font-sans">
      <Navbar/>
      {/* ================= BACKGROUND ARCHITECTURE ================= */}
      {/* Dynamic Background Mesh Grid matching landing page configurations */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      
      {/* High-End Ambient Soft Glow Rings */}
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
            <Shield className="h-5 w-5" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Policy</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Last Updated: June 2026 · Omni Venturess
          </p>
        </div>

        {/* ================= PRIVACY CLAUSES CONTAINER ================= */}
        <div className="mt-12 space-y-6 animate-fade-in-up [animation-delay:200ms]">
          
          {privacySections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div 
                key={idx} 
                className="bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  {/* Icon Housing */}
                  <div className="h-9 w-9 rounded-xl bg-blue-50/60 border border-blue-100/60 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  {/* Text Blocks */}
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

          {/* User Rights Segment */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            <h3 className="text-base font-bold tracking-tight mb-2">Your Data Rights</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              You retain absolute oversight of your information framework. At any given moment, you have the right to request a complete ledger download of your records, initiate corrections regarding misspelled data metrics, or demand total deletion of all parameters hosted across our communications channels.
            </p>
          </div>

          {/* Compliance Footer Contact */}
          <p className="text-xs font-semibold text-slate-400 text-center pt-6 tracking-wide">
            For security enforcement queries or to invoke your operational data rights, coordinate directly with our data compliance terminal at privacy@omniventuress.com.
          </p>

        </div>

      </div>
      <Footer/>
    </div>
  );
}