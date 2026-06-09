"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Bot, Sparkles, HelpCircle } from "lucide-react";

const OMNI_KNOWLEDGE = {
  welcome: "Hello! I am AnAi, your Omni Assistant. Click one of the core categories below, or ask me about our structural operations, and I will route you the exact metrics instantly.",
  business: "💼 *Omni Business Advisory:* We engineer end-to-end corporate frameworks. This includes GTM Strategy Formulation, private limited incorporation, LLP setups, and global Import & Export trade regularizations (IEC/DGFT compliance clearance).",
  finance: "🪙 *Financial Infrastructure:* We optimize capital allocation frameworks. Omni matches your business matrices against 30+ top tier partners to unlock unsecured growth lines, supply chain finance, and flexible term credit options.",
  compliance: "⚖️ *Compliance & Taxation:* We offload complete operational fiscal anxiety. Our accounting branch supervises end-to-end GST management, corporate ROC regularizations, continuous structural audits, and income tax optimizations.",
  technology: "⚙️ *Digital Transformation:* We blueprint modern tech pipelines. We design and deploy tailored AI integration layers, custom scalable cloud infrastructure databases, automated workflow pipelines, and predictive performance dashboards.",
  contact: "📞 *Direct Routing:* To initiate formal advisory steps, click the consultation button on the page or connect directly with our desktop terminal via phone at +91 84520 50941 or via email at info@omniventuress.com."
};

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  isTyping?: boolean;
}

export default function OmniAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentTypingText, setCurrentTypingText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      { id: "msg-welcome", sender: "bot", text: OMNI_KNOWLEDGE.welcome }
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, currentTypingText]);

  const simulateTypewriter = (fullText: string) => {
    let index = 0;
    setCurrentTypingText("");
    
    const tempId = "typing-" + Date.now();
    setMessages(prev => [...prev, { id: tempId, sender: "bot", text: "", isTyping: true }]);

    const interval = setInterval(() => {
      setCurrentTypingText(prev => prev + fullText.charAt(index));
      index++;
      
      if (index >= fullText.length) {
        clearInterval(interval);
        setMessages(prev => prev.map(m => m.id === tempId ? { id: "msg-" + Date.now(), sender: "bot", text: fullText } : m));
        setCurrentTypingText("");
      }
    }, 12);
  };

  const handleSegmentClick = (segmentKey: keyof typeof OMNI_KNOWLEDGE, label: string) => {
    if (currentTypingText) return;

    const userMsgId = "user-" + Date.now();
    setMessages(prev => [...prev, { id: userMsgId, sender: "user", text: `Tell me about ${label}` }]);

    setTimeout(() => {
      simulateTypewriter(OMNI_KNOWLEDGE[segmentKey]);
    }, 400);
  };

  return (
    <>
      {/* ================= 🚀 PRECISELY POSITIONED MOBILE TRIGGER BUBBLE ================= */}
      {/* Sitting beautifully directly on top of the sticky bar (bottom-20 on mobile, bottom-5 on desktop) */}
      <div className="fixed bottom-22 sm:bottom-5 right-4 sm:right-6 z-50 animate-fade-in">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`h-14 w-14 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer relative group border border-white/15 ${
            isOpen ? "rotate-90" : ""
          }`}
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <>
              <Bot className="h-5 w-5" />
              <span className="absolute right-0 top-0 h-3 w-3 rounded-full bg-cyan-400 border-2 border-white animate-ping" />
            </>
          )}
          <span className="absolute right-16 bg-slate-950 text-white text-[10px] font-black px-3 py-1.5 rounded-xl opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-slate-800 tracking-wider uppercase">
            Ask AnAi
          </span>
        </button>
      </div>

      {/* ================= 🗂️ CHAT WINDOW CONTEXT PANEL ================= */}
      {/* Spaced out perfectly to stack cleanly above the button wrapper frame */}
      {isOpen && (
        <div className="fixed bottom-[152px] sm:bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[380px] h-[440px] sm:h-[520px] bg-white border border-slate-200/80 rounded-[2rem] shadow-2xl shadow-slate-950/20 flex flex-col overflow-hidden animate-[fadeInUp_0.3s_ease-out_forwards]">
          
          {/* Header Banner */}
          <div className="p-4 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-cyan-400">
                <Sparkles className="h-4 w-4 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5">
                  AnAi <span className="text-[10px] bg-blue-500/20 border border-blue-500/40 px-1.5 py-0.5 rounded text-cyan-400 uppercase font-bold tracking-widest scale-90">Assistant</span>
                </h3>
                <p className="text-[10px] text-blue-200/70 font-semibold">Omni Ecosystem Live Engine</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 text-blue-200 hover:text-white transition-colors focus:outline-none">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Chat Messages History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs font-semibold leading-relaxed shadow-2xs transition-all ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-white text-slate-700 border border-slate-200/60 rounded-bl-none font-medium"
                  }`}
                >
                  {msg.isTyping ? (
                    currentTypingText || (
                      <div className="flex gap-1 items-center py-1 px-1.5">
                        <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" />
                        <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    )
                  ) : (
                    msg.text.split("\n").map((para, pIdx) => (
                      <p key={pIdx} className={pIdx > 0 ? "mt-1.5" : ""}>
                        {para.split("*").map((str, sIdx) => sIdx % 2 === 1 ? <strong key={sIdx} className="font-bold text-slate-900">{str}</strong> : str)}
                      </p>
                    ))
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Predefined Core Segment Quick Action Pills */}
          <div className="p-3 bg-white border-t border-slate-100 space-y-2">
            <div className="text-[9px] font-black uppercase text-slate-400 tracking-wider px-1 flex items-center gap-1">
              <HelpCircle className="h-3 w-3" /> Select Segment to Query Info:
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => handleSegmentClick("business", "Business Consulting")}
                disabled={!!currentTypingText}
                className="px-3 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200/60 hover:border-blue-300 rounded-xl text-[11px] font-bold text-slate-700 hover:text-blue-600 transition-all text-left truncate cursor-pointer disabled:opacity-50"
              >
                💼 Business & Setup
              </button>
              <button 
                onClick={() => handleSegmentClick("finance", "Finance & Loans")}
                disabled={!!currentTypingText}
                className="px-3 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200/60 hover:border-blue-300 rounded-xl text-[11px] font-bold text-slate-700 hover:text-blue-600 transition-all text-left truncate cursor-pointer disabled:opacity-50"
              >
                🪙 Capital & Funding
              </button>
              <button 
                onClick={() => handleSegmentClick("compliance", "Taxation")}
                disabled={!!currentTypingText}
                className="px-3 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200/60 hover:border-blue-300 rounded-xl text-[11px] font-bold text-slate-700 hover:text-blue-600 transition-all text-left truncate cursor-pointer disabled:opacity-50"
              >
                ⚖️ Audit & Taxation
              </button>
              <button 
                onClick={() => handleSegmentClick("technology", "Digital Tech")}
                disabled={!!currentTypingText}
                className="px-3 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200/60 hover:border-blue-300 rounded-xl text-[11px] font-bold text-slate-700 hover:text-blue-600 transition-all text-left truncate cursor-pointer disabled:opacity-50"
              >
                ⚙️ AI & Tech Stack
              </button>
            </div>

            <div className="pt-1">
              <button
                onClick={() => handleSegmentClick("contact", "Advisory Connect")}
                disabled={!!currentTypingText}
                className="w-full py-2 bg-blue-50 hover:bg-blue-600 border border-blue-100 text-blue-600 hover:text-white text-[11px] font-extrabold rounded-xl text-center transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50"
              >
                <span>📞 Connect With Human Advisor</span>
              </button>
            </div>
          </div>

        </div>
      )}
    </>
  );
}