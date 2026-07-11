"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Eye, Award, CheckCircle, Globe } from "lucide-react";

const TEAM = [
  {
    name: "Zubair Abdullah",
    role: "Managing Director",
    image: "/Pictures_of_Directors/Zubair.png"
  },
  {
    name: "Hassan Masood",
    role: "Director Operations",
    image: "/Pictures_of_Directors/Hassan.png"
  },
  {
    name: "Umer Safdar",
    role: "Director Strategy",
    image: "/Pictures_of_Directors/Umer.png"
  },
  {
    name: "Hamza Latif",
    role: "GIS Consultant",
    initials: "HL"
  },
  {
    name: "Tayyab Raza",
    role: "GIS Analyst",
    initials: "TR"
  },
  {
    name: "Zainab Mushtaq",
    role: "GIS Analyst",
    initials: "ZM"
  },
  {
    name: "Iqra Latif",
    role: "Business Development Manager",
    initials: "IL"
  },
  {
    name: "Ahmed Ayaz Tahir",
    role: "UI/UX Designer",
    initials: "AT"
  }
];

export default function About() {
  const [activeTab, setActiveTab] = useState<"mission" | "vision">("mission");

  return (
    <section id="about" className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none" />

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Content & Toggles */}
          <div className="lg:col-span-6">
            <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
              About the Company
            </span>
            <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-6">
              Welcome to <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                The Map Ventures
              </span>
            </h2>

            <div className="space-y-5 text-text-slate/90 leading-relaxed font-sans text-base sm:text-lg mb-8">
              <p>
                The Map Ventures provides GIS and Remote Sensing services while delivering precise, innovative, and impactful geospatial solutions.
              </p>
              <p>
                We help organizations leverage spatial intelligence to make informed decisions, optimize operations, and achieve sustainable growth.
              </p>
            </div>

            {/* Tabs Selector */}
            <div className="flex gap-2 p-1.5 bg-bg-slate border border-white/5 rounded-xl max-w-sm mb-6">
              <button
                onClick={() => setActiveTab("mission")}
                className={`flex-1 py-3 px-4 rounded-lg font-outfit font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === "mission"
                    ? "bg-gradient-to-r from-primary to-secondary text-text-white shadow-lg"
                    : "text-text-slate/60 hover:text-text-slate hover:bg-white/5"
                }`}
              >
                <Award className="w-4 h-4" />
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab("vision")}
                className={`flex-1 py-3 px-4 rounded-lg font-outfit font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === "vision"
                    ? "bg-gradient-to-r from-primary to-secondary text-text-white shadow-lg"
                    : "text-text-slate/60 hover:text-text-slate hover:bg-white/5"
                }`}
              >
                <Eye className="w-4 h-4" />
                Our Vision
              </button>
            </div>

            {/* Tab Contents */}
            <div className="min-h-[140px] relative">
              <AnimatePresence mode="wait">
                {activeTab === "mission" && (
                  <motion.div
                    key="mission"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-2xl glass-panel border border-white/5"
                  >
                    <h3 className="font-outfit text-xl font-bold text-text-white mb-2 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-accent" /> Delivering High Quality Services
                    </h3>
                    <p className="text-text-slate text-sm sm:text-base leading-relaxed">
                      Deliver high-quality GIS and Remote Sensing services that enable clients to make informed decisions, improve operations, and achieve their goals.
                    </p>
                  </motion.div>
                )}

                {activeTab === "vision" && (
                  <motion.div
                    key="vision"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-2xl glass-panel border border-white/5"
                  >
                    <h3 className="font-outfit text-xl font-bold text-text-white mb-2 flex items-center gap-2">
                      <Eye className="w-5 h-5 text-primary animate-pulse" /> Global Geospatial Leadership
                    </h3>
                    <p className="text-text-slate text-sm sm:text-base leading-relaxed">
                      To be a leading provider of innovative geospatial solutions that help organizations address global challenges and support sustainable development.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: Professional Animated GIS/Spatial Illustration */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Visual background circle glow */}
            <div className="absolute w-72 h-72 rounded-full bg-primary/10 blur-[80px] z-0" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-square rounded-full border border-white/5 bg-bg-slate/30 p-8 flex items-center justify-center shadow-xl"
            >
              {/* Outer spinning radar coordinates orbit */}
              <div className="absolute inset-0 rounded-full border border-dashed border-primary/20 animate-spin" style={{ animationDuration: "40s" }} />
              
              {/* Medium spinning orbit */}
              <div className="absolute inset-8 rounded-full border border-secondary/15 animate-spin" style={{ animationDuration: "25s", animationDirection: "reverse" }} />

              {/* Inner tech ring */}
              <div className="absolute inset-16 rounded-full border border-accent/20 flex items-center justify-center">
                <Globe className="w-16 h-16 text-primary animate-pulse" />
              </div>

              {/* Floating Spatial coordinates */}
              <div className="absolute top-4 left-6 bg-bg-dark/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono text-accent flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>SYS_ALIGNED</span>
              </div>

              <div className="absolute bottom-6 right-6 bg-bg-dark/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono text-primary flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                <span>RESOLVING...</span>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 right-2 bg-bg-dark/80 backdrop-blur-md px-2.5 py-1 border border-white/10 rounded text-[9px] font-mono text-text-slate/75">
                ALT: 480km
              </div>

              {/* Animated scanning line overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(124, 58, 237, 0.15)" strokeWidth="0.5" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="0.5" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Meet the Team Section */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
              Our Experts
            </span>
            <h3 className="font-outfit text-3xl sm:text-4xl font-extrabold text-text-white tracking-tight">
              Meet the Team
            </h3>
            <p className="text-text-slate/85 mt-3 text-sm sm:text-base">
              Our dedicated professionals combine years of experience in spatial systems, remote sensing, and custom development.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {TEAM.map((member, i) => (
              <div
                key={i}
                className="group relative rounded-2xl p-6 bg-bg-slate/20 border border-white/5 overflow-hidden transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* Photo Container */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors duration-300 mb-4 bg-bg-dark flex items-center justify-center relative shrink-0">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center font-outfit font-extrabold text-2xl text-primary uppercase select-none">
                      {member.initials}
                    </div>
                  )}
                </div>

                {/* Member Details */}
                <h4 className="font-outfit text-base sm:text-lg font-extrabold text-text-white mb-1">
                  {member.name}
                </h4>
                <p className="text-xs text-text-slate/65 font-medium">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
