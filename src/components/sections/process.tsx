"use client";

import React, { useState } from "react";
import { Compass, Lightbulb, Rocket, BarChart3, ArrowRight, X, MessageSquare } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Compass,
    title: "Discover",
    desc: "Deep diagnostic on your business, financials and market mapping layouts.",
  },
  {
    number: "2",
    icon: Lightbulb,
    title: "Strategize",
    desc: "A focused roadmap engineered with measurable structural milestones and ROI.",
  },
  {
    number: "3",
    icon: Rocket,
    title: "Execute",
    desc: "We embed with your core team — managing finance, tech, compliance, and ops.",
  },
  {
    number: "4",
    icon: BarChart3,
    title: "Scale",
    desc: "Compounding growth models through capital optimization, systems and deep partnerships.",
  },
];

export default function ProcessAndCTA() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    serviceNeeded: "Business Consulting",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    // Destination WhatsApp number formatting
    const phoneNumber = "918452050941";
    
    // Constructing a structured, professional business message string
    const messageTemplate = `*New Consultation Request — Omni Venturess* \n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `🏢 *Business Name:* ${formData.businessName}\n` +
      `⚙️ *Service Selected:* ${formData.serviceNeeded}\n` +
      `💬 *Details:* ${formData.message}`;

    // Safely encoding special text characters for browser API routing
    const encodedMessage = encodeURIComponent(messageTemplate);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Redirect user to the WhatsApp transmission hook
    window.open(whatsappUrl, "_blank");
    
    // Close form and clear local inputs
    setIsFormOpen(false);
    setFormData({ name: "", businessName: "", serviceNeeded: "Business Consulting", message: "" });
  };

  return (
    <div id="process" className="relative w-full">
      
      {/* ================= SECTION 1: HOW WE WORK TIMELINE ================= */}
      <section className="py-24 bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-gradient-radial from-blue-50/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Header Area */}
          <div className="max-w-3xl mb-20 animate-fade-in-up [animation-fill-mode:both]">
            <p className="text-xs font-bold text-blue-600 tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full inline-block shadow-xs">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mt-3 leading-tight">
              A clear path from <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-blue-800 to-blue-600">idea</span> to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-cyan-400">impact</span>
            </h2>
          </div>

          {/* Process Row Matrix Wrapper */}
          <div className="relative">
            {/* Desktop Animated Track */}
            <div className="absolute top-[28px] left-[40px] right-[40px] h-[2px] bg-slate-100 hidden md:block pointer-events-none">
              <div className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-100 rounded-full animate-[drawWidth_2.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ width: '0%' }} />
            </div>

            {/* Mobile Animated Track */}
            <div className="absolute top-[30px] bottom-[30px] left-[28px] w-[2px] bg-slate-100 md:hidden pointer-events-none">
              <div className="w-full bg-gradient-to-b from-blue-600 via-cyan-400 to-blue-100 rounded-full animate-[drawHeight_2.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ height: '0%' }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div 
                    key={step.number}
                    className="relative flex flex-row md:flex-col items-start gap-6 md:gap-0 group animate-fade-in-up [animation-fill-mode:both]"
                    style={{ animationDelay: `${(idx + 1) * 200}ms` }}
                  >
                    <div className="relative z-10 flex-shrink-0 mb-5">
                      <div className="h-14 w-14 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-500 shadow-xs group-hover:shadow-xl group-hover:shadow-blue-500/20 group-hover:scale-105">
                        <Icon className="h-5 w-5 stroke-[2]" />
                      </div>
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#030a21] text-white text-[10px] font-black flex items-center justify-center border-2 border-white shadow-xs">
                        {step.number}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1 md:pt-0">
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-xs md:max-w-none">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ================= SECTION 2: HIGH-END TECH BLUE CTA BANNER ================= */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#020617] via-[#051952] to-[#011e69] p-10 sm:p-16 lg:p-20 text-center overflow-hidden shadow-2xl border border-blue-950/30 transition-transform duration-700 hover:scale-[1.005]">
            
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            <div className="absolute -left-[10%] top-1/4 w-[40rem] h-[40rem] bg-gradient-radial from-cyan-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -right-[10%] bottom-0 w-[35rem] h-[35rem] bg-gradient-radial from-blue-500/20 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15] text-balance">
                Ready to accelerate your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 font-black">
                  business growth?
                </span>
              </h2>
              
              <p className="text-sm sm:text-base text-blue-100/80 font-medium max-w-lg mx-auto leading-relaxed">
                Speak with our experts and discover tailored data-driven solutions engineered specifically for your business scalability parameters.
              </p>

              {/* Action Button */}
              <div className="pt-4 flex justify-center">
                <button suppressHydrationWarning
                  onClick={() => setIsFormOpen(true)}
                  className="group inline-flex items-center gap-2 bg-white hover:bg-cyan-400 text-[#030a21] hover:text-slate-950 text-sm font-bold px-7 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-cyan-400/10 active:scale-95 cursor-pointer"
                >
                  Schedule Consultation
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 📋 WHATSAPP FORM OVERLAY MODAL ================= */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop Glass Mask */}
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-md" onClick={() => setIsFormOpen(false)} />

          {/* Form Content Structure */}
          <div className="relative w-full max-w-md bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden z-10 animate-fade-in-up">
            
            {/* Header Banner */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">Consultation Request</h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Submit to initiate a chat with our team</p>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="p-1.5 rounded-full bg-white border border-slate-100 text-slate-400 hover:text-slate-700 transition-colors focus:outline-none">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form Fields Context */}
            <form onSubmit={handleSubmitToWhatsApp} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Your Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 font-medium text-slate-800" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Company / Business Name</label>
                <input required type="text" name="businessName" value={formData.businessName} onChange={handleInputChange} placeholder="Acme Corp" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 font-medium text-slate-800" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Requirement Segment</label>
                <select name="serviceNeeded" value={formData.serviceNeeded} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 font-bold text-slate-700">
                  <option>Business Consulting</option>
                  <option>Business Registration</option>
                  <option>Compliance & Taxation</option>
                  <option>Digital Transformation</option>
                  <option>Business Loans</option>
                  <option>Import & Export</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Brief Message</label>
                <textarea required rows={3} name="message" value={formData.message} onChange={handleInputChange} placeholder="Tell us about your structural targets or obstacles..." className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 resize-none font-medium text-slate-800" />
              </div>

              {/* Submit to WhatsApp Interactive Hook Button */}
              <button type="submit" className="w-full mt-2 bg-[#25d366] hover:bg-[#20ba5a] text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 transition-all active:scale-[0.99] cursor-pointer">
                <MessageSquare className="h-4 w-4 fill-white" />
                Submit on WhatsApp
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Structural Timeline Vector Rail Keyframes */}
      <style jsx global>{`
        @keyframes drawWidth { to { width: 100%; } }
        @keyframes drawHeight { to { height: 100%; } }
      `}</style>

    </div>
  );
}