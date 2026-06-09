"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, Phone, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";

// Categorized service offerings matching your startup's core ecosystem pillars
const serviceCategories = [
  {
    category: "Corporate Frameworks",
    options: ["Business Consulting", "Business Registration", "Import & Export Advisory"]
  },
  {
    category: "Financial Infrastructure",
    options: ["Business Loans & Funding", "Capital Optimization", "Corporate Banking Setup"]
  },
  {
    category: "Scale & Compliance",
    options: ["Compliance & Taxation", "Audit & Internal Controls", "Strategic Partnerships"]
  },
  {
    category: "Tech & Digital",
    options: ["Digital Transformation", "AI & Data Automation", "Custom Software & Systems"]
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Business Consulting", // Default selected fallback
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const targetWhatsAppNumber = "918452050941";

    const messageTemplate = 
      `*New Corporate Inquiry — Omni Venturess* \n\n` +
      `👤 *Client Name:* ${formData.name}\n` +
      `📧 *Email Address:* ${formData.email}\n` +
      `📞 *Phone Number:* ${formData.phone}\n` +
      `🏢 *Company / Entity:* ${formData.company || "Not Specified"}\n` +
      `⚙️ *Interested Service:* ${formData.service}\n\n` +
      `💬 *Inquiry Details:* \n${formData.message}`;

    const encodedText = encodeURIComponent(messageTemplate);
    const whatsappEndpoint = `https://wa.me/${targetWhatsAppNumber}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappEndpoint, "_blank");
      setIsSubmitting(false);
      setIsSuccess(true);
      
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "Business Consulting",
        message: "",
      });

      setTimeout(() => setIsSuccess(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-50/50 border-t border-slate-100 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[45rem] h-[45rem] bg-gradient-radial from-blue-100/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-[35rem] h-[35rem] bg-gradient-radial from-cyan-100/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* ================= LEFT COLUMN: INTRO & CONNECT DETAILS ================= */}
          <div className="lg:col-span-5 space-y-8 animate-fade-in-up">
            <div className="space-y-3">
              <p className="text-xs font-bold text-blue-600 tracking-widest uppercase bg-blue-100/60 px-3 py-1 rounded-full inline-block shadow-2xs">
                Get In Touch
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Let’s build something <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-50">
                  extraordinary
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed pt-2 max-w-md">
                Have an inquiry or want to discuss a strategic layout? Drop your metrics into our processing framework, and route straight to our desktop terminal.
              </p>
            </div>

            {/* Quick Contact Connect Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl shadow-2xs group hover:border-blue-400 transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Call Us Directly</h4>
                  <p className="text-sm font-bold text-slate-800 tracking-tight mt-0.5">+91 84520 50941</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl shadow-2xs group hover:border-blue-400 transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Our Advisory</h4>
                  <p className="text-sm font-bold text-slate-800 tracking-tight mt-0.5">info@omniventuress.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl shadow-2xs group hover:border-blue-400 transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Headquarters</h4>
                  <p className="text-sm font-bold text-slate-800 tracking-tight mt-0.5">Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: PREMIUM COMPACT CONTACT FORM ================= */}
          <div className="lg:col-span-7 w-full animate-fade-in-up [animation-delay:200ms]">
            <div className="bg-white border border-slate-200/80 shadow-xl rounded-[2rem] p-6 sm:p-10 relative overflow-hidden">
              
              {/* Success Notification Banner Anchor */}
              {isSuccess && (
                <div className="absolute top-4 left-4 right-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-emerald-800 z-30 animate-fade-in-down">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs font-bold">Inquiry Compiled! Redirecting to WhatsApp Gateway secure line...</span>
                </div>
              )}

              <form onSubmit={handleWhatsAppRedirect} className="space-y-6 relative">
                
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      placeholder="John Doe" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/30 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="john@company.com" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/30 text-slate-800"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Phone Number</label>
                    <input 
                      required 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      placeholder="+91 98765 43210" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/30 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Company Name (Optional)</label>
                    <input 
                      type="text" 
                      name="company" 
                      value={formData.company} 
                      onChange={handleInputChange} 
                      placeholder="Acme Ventures" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/30 text-slate-800"
                    />
                  </div>
                </div>

                {/* ================= OPTIMIZED MULTI-SERVICE DROPDOWN SELECTION ================= */}
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Requirement Segment</label>
                  <select 
                    name="service" 
                    value={formData.service} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/50 text-slate-700 cursor-pointer"
                  >
                    {serviceCategories.map((group) => (
                      <optgroup key={group.category} label={group.category} className="font-bold text-slate-400 bg-white">
                        {group.options.map((option) => (
                          <option key={option} value={option} className="text-slate-800 font-medium">
                            {option}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                {/* Row 4: Text Area Details */}
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Message / Objectives</label>
                  <textarea 
                    required 
                    rows={4} 
                    name="message" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    placeholder="Briefly state your functional targets, timeline considerations, or structural barriers..." 
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/30 resize-none text-slate-800 leading-relaxed"
                  />
                </div>

                {/* Row 5: Action Submission Trigger */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#25d366] hover:bg-[#1ebd54] disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-[0.995] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <MessageSquare className="h-4 w-4 fill-white stroke-[0]" />
                        <span>Send Message on WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4 ml-0.5 opacity-80" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}