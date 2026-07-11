import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import FeaturedMaps from "@/components/FeaturedMaps";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import WhyChooseUs from "@/components/WhyChooseUs";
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

        {/* Interactive About Company sections */}
        <About />

        {/* Dynamic Services grid */}
        <Services />

        {/* Spatial Projects showcases */}
        <Projects />

        {/* Featured Maps Gallery */}
        <FeaturedMaps />

        {/* Process roadmap timeline */}
        <Process />

        {/* Why Choose Us feature cards */}
        <WhyChooseUs />

        {/* Technology expertise stacks */}
        <Technologies />

        {/* Consultation secure form details */}
        <Contact />
      </main>

      {/* Corporate structural footer */}
      <Footer />
    </div>
  );
}
