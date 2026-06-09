"use client";

import React, { useState } from "react";
import { 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  Cpu, 
  Coins, 
  Globe, 
  X, 
  ArrowUpRight, 
  CheckCircle2 
} from "lucide-react";

const servicesData = [
  {
    id: "business-consulting",
    icon: Briefcase,
    title: "Business Consulting",
    shortDesc: "Strategy, operations and growth advisory tailored to your stage and category.",
    longDesc: "Accelerate market expansion and minimize overheads. Our consulting model delivers precise strategic architectural pathways for structural fundraising, structural market penetration, and sustainable core operational models.",
    points: ["GTM Strategy Formulation", "Operational Architecture Design", "Scalability & Vulnerability Mapping", "Fundraising Advisory Support"],
  },
  {
    id: "business-registration",
    icon: FileText,
    title: "Business Registration",
    shortDesc: "Incorporation, licensing and structure — done right from day one.",
    longDesc: "Form your corporate structure cleanly. We handle rigorous setup legal frameworks, regulatory validation documentation, and license fast-tracking so you can run operations securely without legal friction.",
    points: ["Private Limited Incorporation", "LLP & Partnership Formatting", "Custom Regulatory Licenses", "Corporate Governance Frameworks"],
  },
  {
    id: "compliance-taxation",
    icon: ShieldCheck,
    title: "Compliance & Taxation",
    shortDesc: "GST, ROC, income tax and ongoing compliance handled end to end.",
    longDesc: "Offload your tax anxieties completely. Our comprehensive accounting division supervises constant audits, cross-border fiscal treaties, dynamic deduction calculations, and reliable government filings.",
    points: ["End-to-End GST Management", "Corporate ROC Regularization", "Income Tax & Corporate Audit Filing", "Tax Optimization Strategies"],
  },
  {
    id: "digital-transformation",
    icon: Cpu,
    title: "Digital Transformation",
    shortDesc: "Modern systems, automation and data — built for measurable outcomes.",
    longDesc: "Modernize legacy pipelines with tailored AI structures, customized cloud-backed architecture databases, smart automation hooks, and deep workflow insights designed for real financial performance.",
    points: ["Custom AI Integration Layering", "Cloud Infrastructure Optimization", "Workflow Automation Pipelines", "Advanced Predictive Analytics"],
  },
  {
    id: "business-loans",
    icon: Coins,
    title: "Business Loans",
    shortDesc: "Working capital, term loans and structured finance via 30+ partners.",
    longDesc: "Inject capital into your growth engines smoothly. Leverage deep access with top tier financial institutions and flexible non-banking institutions to lock down optimal interest structures and hassle-free working lines.",
    points: ["Unsecured Growth Capital", "Flexible Term Credit Lines", "Equipment & Supply Chain Finance", "Collateral Optimization Support"],
  },
  {
    id: "import-export",
    icon: Globe,
    title: "Import & Export",
    shortDesc: "IEC, DGFT, compliance and trade finance for global operations.",
    longDesc: "Conquer global market trade borders. Our compliance agents oversee international supply chain protocols, customs validations, central trade permits, and foreign currency risk mitigation tools.",
    points: ["IEC Code Rapid Issuance", "DGFT Compliance Mapping", "Customs clearance Advisory", "International Trade Risk Hedging"],
  },
];

export default function Services() {
  const [activeModal, setActiveModal] = useState<typeof servicesData[0] | null>(null);

  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-slate-50 via-slate-100/40 to-slate-50 border-y border-slate-200/50 overflow-hidden">
      {/* Background Radial Glow Layer for Section Differentiation */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80rem] h-[50rem] bg-gradient-radial from-blue-100/40 to-transparent rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="max-w-3xl mb-16 animate-fade-in-up">
          <p className="text-xs font-bold text-blue-600 tracking-widest uppercase bg-blue-100/60 px-3 py-1 rounded-full inline-block shadow-xs">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mt-3 leading-tight text-balance">
            A complete operating stack for <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-blue-700 to-blue-600">
              ambitious businesses
            </span>
          </h2>
        </div>

        {/* ================= 🧩 PERFECTLY SYMMETRICAL EQUAL GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => setActiveModal(service)}
                className="group relative bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-400/80 cursor-pointer overflow-hidden animate-fade-in-up h-full"
                style={{ animationDelay: `${(index + 1) * 80}ms` }}
              >
                {/* Decorative Subtle Internal Glow Accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-blue-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Icon Frame */}
                  <div className="h-11 w-11 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-500 shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed mt-2.5 line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                {/* View Details CTA Base Anchor */}
                <div className="mt-8 pt-4 border-t border-slate-100/80 flex items-center justify-between w-full">
                  <span className="text-xs font-bold tracking-wide text-slate-400 group-hover:text-blue-600 transition-colors">
                    View Details
                  </span>
                  <div className="h-7 w-7 rounded-full bg-slate-50 border border-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-all">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= 🗂️ POPUP INFO PANEL MODAL ================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <div 
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-500"
            onClick={() => setActiveModal(null)}
          />

          <div className="relative w-full max-w-xl bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden z-10 animate-fade-in-up max-h-[85vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-blue-50 via-slate-50 to-cyan-50 border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/10">
                  <activeModal.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  {activeModal.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-400 hover:text-slate-700 border border-slate-100 transition-colors focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body Components */}
            <div className="p-6 space-y-6 overflow-y-auto">
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Overview</h4>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {activeModal.longDesc}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">Key Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeModal.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 bg-slate-50/80 border border-slate-100 rounded-xl">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-semibold text-slate-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2 sticky bottom-0 z-10">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-full text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors"
              >
                Close
              </button>
              <a 
                href="#contact" 
                onClick={() => {
                  setActiveModal(null);
                  const contactEl = document.getElementById("contact");
                  if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-blue-600 hover:bg-slate-950 text-white text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-colors shadow-sm"
              >
                Inquire Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}