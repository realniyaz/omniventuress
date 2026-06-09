import React from "react";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Partner from "@/components/sections/partner";
import ProcessAndCTA from "@/components/sections/process";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Main Structural Wrapper */}
      <main className="relative min-h-screen bg-white">
        
        {/* Hero Area (Mapped to #home implicitly) */}
        <Hero />
        <Services/>
        <Partner/>
        <ProcessAndCTA/>
        <Contact/>
        <Footer/>
      </main>
    </>
  );
}