"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, HelpCircle, Hammer, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Understand",
    description: "Gather client requirements, compile project goals, and determine spatial guidelines.",
    icon: HelpCircle,
    color: "text-blue-400",
    glow: "rgba(37, 99, 235, 0.2)"
  },
  {
    number: "02",
    title: "Analyze",
    description: "Collect, verify, clean, and process multi-resolution spatial datasets and imagery.",
    icon: Eye,
    color: "text-purple-400",
    glow: "rgba(124, 58, 237, 0.2)"
  },
  {
    number: "03",
    title: "Build",
    description: "Develop interactive maps, configure database layers, and design GIS pipelines.",
    icon: Hammer,
    color: "text-amber-400",
    glow: "rgba(245, 158, 11, 0.2)"
  },
  {
    number: "04",
    title: "Deliver",
    description: "Deploy production code, train client teams, and provide technical lifecycle support.",
    icon: CheckCircle2,
    color: "text-emerald-400",
    glow: "rgba(34, 197, 94, 0.2)"
  }
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Grid line grid */}
      <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none" />

      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        
        {/* Title Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Methodology
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-4">
            How We Work
          </h2>
          <p className="text-text-slate/85 text-base">
            We follow a structured, coordinate-driven approach to execute spatial intelligence projects successfully.
          </p>
        </div>

        {/* Timeline Desktop & Mobile Grid */}
        <div className="relative">
          {/* Central connecting line for desktop */}
          <div className="hidden lg:block absolute top-[43px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative flex flex-col items-center lg:items-start group"
                >
                  {/* Timeline circle marker */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-bg-slate border border-white/10 flex items-center justify-center mb-6 group-hover:border-primary/50 transition-colors duration-300">
                    <div 
                      className="absolute inset-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${step.glow} 0%, transparent 70%)`
                      }}
                    />
                    <span className="text-xl font-mono font-black text-text-slate/50 group-hover:text-primary transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>

                  {/* Desktop connecting status dot */}
                  <div className="hidden lg:block absolute top-[40px] left-[calc(10%+40px)] w-2 h-2 rounded-full bg-primary/40 border border-primary z-20 group-hover:bg-accent transition-colors duration-300" />

                  {/* Step Card details */}
                  <div className="text-center lg:text-left p-6 rounded-2xl glass-panel border border-white/5 group-hover:border-primary/10 transition-all duration-300 bg-bg-dark/60 w-full">
                    <h3 className="font-outfit text-xl font-bold text-text-white mb-2 flex items-center justify-center lg:justify-start gap-2">
                      <Icon className={`w-5 h-5 ${step.color}`} />
                      {step.title}
                    </h3>
                    <p className="text-text-slate/80 text-sm leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
