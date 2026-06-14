import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-text-white">
      {/* Global sticky/floating navigation */}
      <Navbar />

      <main>
        {/* Hero visual grid section */}
        <Hero />

        {/* Dynamic Services grid */}
        <Services />

        {/* Spatial Projects showcases */}
        <Projects />

        {/* Process roadmap timeline */}
        <Process />

        {/* Why Choose Us feature cards */}
        <WhyChooseUs />

        {/* Interactive About Company sections */}
        <About />

        {/* Technology expertise stacks */}
        <Technologies />

        {/* Client endorsements slider */}
        <Testimonials />

        {/* Consultation secure form details */}
        <Contact />
      </main>

      {/* Corporate structural footer */}
      <Footer />
    </div>
  );
}
