import React from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-text-white pt-16">
      <main>
        {/* Hero visual grid section */}
        <Hero />

        {/* Trusted By partner logos */}
        <TrustedBy />

        {/* Why Choose Us feature cards */}
        <WhyChooseUs />

        {/* Featured Projects showcases */}
        <Projects />

        {/* Home SaaS CTA Block */}
        <section className="relative py-24 bg-white border-t border-slate-200 overflow-hidden text-center grid-bg-light">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-primary/5 blur-[120px] z-0 pointer-events-none" />
          
          <div className="relative z-10 w-[92%] max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight mb-6">
              Ready to Reconstruct <br className="hidden sm:inline" />
              Your Spatial Workflows?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-medium">
              Partner with geospatial experts to build robust, precise, and interactive map intelligence systems tailored to your enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
              <Link 
                href="/contact" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold font-outfit bg-slate-950 text-white shadow-xl hover:bg-primary hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
              >
                Request Free Consultation
              </Link>
              <Link 
                href="/services" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold font-outfit bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
              >
                Explore Core Services
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
