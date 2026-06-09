"use client";

import React, { useState } from "react";
import { Phone, MessageSquare, X, ArrowUpRight } from "lucide-react";

export default function MobileStickyActions() {
  const [isOpen, setIsOpen] = useState(false);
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

    const phoneNumber = "918452050941";
    
    // Clean, corporate summary block template for WhatsApp transmission
    const messageTemplate = `*Mobile Quick Inquiry — Omni Venturess* \n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `🏢 *Company:* ${formData.businessName}\n` +
      `⚙️ *Requirement:* ${formData.serviceNeeded}\n` +
      `💬 *Message:* ${formData.message}`;

    const encodedMessage = encodeURIComponent(messageTemplate);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    setIsOpen(false);
    setFormData({ name: "", businessName: "", serviceNeeded: "Business Consulting", message: "" });
  };

  return (
    <>
      {/* ================= 📱 STICKY FLOATING ACTIONS FOOTER (MOBILE ONLY) ================= */}
      <div className="md:hidden fixed bottom-5 left-4 right-4 z-40 animate-[fadeInUp_0.4s_ease-out_forwards]">
        <div className="bg-gradient-to-r from-slate-950/90 via-blue-950/95 to-slate-950/90 backdrop-blur-lg border border-white/10 rounded-full p-2 flex items-center gap-2 shadow-2xl shadow-blue-950/40">
          
          {/* Action A: Native Phone Call Trigger */}
          <a
            href="tel:+918452050941"
            className="flex-1 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-xs font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 border border-white/5 transition-all"
          >
            <Phone className="h-3.5 w-3.5 text-blue-400 fill-blue-400/20" />
            <span>Call Now</span>
          </a>

          {/* Action B: Pop-up Form Trigger */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex-1 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5 fill-white stroke-[0]" />
            <span>Enquire Now</span>
          </button>

        </div>
      </div>

      {/* ================= 🗂️ ECOSYSTEM INQUIRY FORM MODAL OVERLAY ================= */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Glass Overlay Mask */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300" onClick={() => setIsOpen(false)} />

          {/* Content Card Panel */}
          <div className="relative w-full max-w-sm bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden z-10 max-h-[85vh] flex flex-col animate-[fadeInUp_0.3s_ease-out_forwards]">
            
            {/* Header Area */}
            <div className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900 tracking-tight">Quick Inquiry</h3>
                <p className="text-[11px] text-slate-500 font-medium">Direct routing to our WhatsApp division</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-full bg-white border border-slate-100 text-slate-400 hover:text-slate-700 transition-colors focus:outline-none">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Input Target Matrix */}
            <form onSubmit={handleSubmitToWhatsApp} className="p-5 space-y-3.5 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Your Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Aarav Mehta" className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 text-slate-800" />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Company / Entity</label>
                <input required type="text" name="businessName" value={formData.businessName} onChange={handleInputChange} placeholder="Manufacturing / Retail" className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 text-slate-800" />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Select Service</label>
                <select name="serviceNeeded" value={formData.serviceNeeded} onChange={handleInputChange} className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 text-slate-700 cursor-pointer">
                  <option>Business Consulting</option>
                  <option>Business Registration</option>
                  <option>Compliance & Taxation</option>
                  <option>Digital Transformation</option>
                  <option>Business Loans</option>
                  <option>Import & Export</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Message</label>
                <textarea required rows={2} name="message" value={formData.message} onChange={handleInputChange} placeholder="What are you looking to solve?" className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/30 resize-none text-slate-800" />
              </div>

              {/* Submit Transmit Hook */}
              <button type="submit" className="w-full mt-1 bg-[#25d366] hover:bg-[#1fbe59] text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 transition-all active:scale-[0.99] cursor-pointer text-xs">
                <MessageSquare className="h-4 w-4 fill-white" />
                <span>Submit on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  );
}