"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { HelpCircle, Eye, Hammer, CheckCircle2, Navigation } from "lucide-react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  details: string;
  icon: React.ElementType;
  color: string;
  svgGraphic: React.ReactNode;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Understand & Scope",
    description: "Compiling spatial parameters, target bounds, and analytical output requirements.",
    details: "We start by auditing your project boundaries, defining target coordinate systems (EPSG), and outlining custom spatial metrics tailored to your operational goals.",
    icon: HelpCircle,
    color: "#3b82f6", // Primary
    svgGraphic: (
      <svg className="w-full h-40 text-primary" viewBox="0 0 200 120" fill="none">
        <rect x="10" y="10" width="180" height="100" rx="6" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="100" cy="60" r="25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M70 60 L130 60" stroke="currentColor" strokeWidth="1" />
        <path d="M100 30 L100 90" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="60" r="4" fill="#3b82f6" />
        <text x="18" y="25" fill="currentColor" fontSize="7" fontFamily="monospace">GRID_TARGET_ALIGN</text>
      </svg>
    )
  },
  {
    number: "02",
    title: "Compile & Process",
    description: "Ingesting, cataloging, and cleaning high-resolution raster and vector datasets.",
    details: "Your imagery (Sentinel-2, Landsat, DEMs) is cleaned, pre-processed for atmospheric corrections, and stacked into PostGIS database indices.",
    icon: Eye,
    color: "#8b5cf6", // Secondary
    svgGraphic: (
      <svg className="w-full h-40 text-secondary" viewBox="0 0 200 120" fill="none">
        <polygon points="100,20 160,40 100,60 40,40" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.05" />
        <polygon points="100,50 160,70 100,90 40,70" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.1" />
        <polygon points="100,80 160,100 100,120 40,100" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.05" />
        <line x1="100" y1="40" x2="100" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="100" cy="70" r="3" fill="#8b5cf6" />
      </svg>
    )
  },
  {
    number: "03",
    title: "Analyze & Reconstruct",
    description: "Executing complex spatial analytics and bespoke map cartography layouts.",
    details: "Running geostatistical models, proximity calculations, or image segmentation. We then layout maps with clean typography, indices, and visual balance.",
    icon: Hammer,
    color: "#10b981", // Accent
    svgGraphic: (
      <svg className="w-full h-40 text-accent" viewBox="0 0 200 120" fill="none">
        <path d="M30,80 Q100,20 170,80" stroke="currentColor" strokeWidth="1.5" />
        <path d="M30,95 Q100,45 170,95" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="65" cy="53" r="3.5" fill="currentColor" />
        <circle cx="100" cy="48" r="3.5" fill="currentColor" />
        <circle cx="135" cy="53" r="3.5" fill="currentColor" />
        <line x1="65" y1="53" x2="100" y2="48" stroke="currentColor" strokeWidth="0.8" />
        <line x1="100" y1="48" x2="135" y2="53" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    )
  },
  {
    number: "04",
    title: "Deploy & Support",
    description: "Deploying interactive platforms, exports, and continuous query support.",
    details: "We publish direct vector tile endpoints, host portals on static cloud networks, cycle client review edits, and provide lifetime code maintenance.",
    icon: CheckCircle2,
    color: "#3b82f6",
    svgGraphic: (
      <svg className="w-full h-40 text-primary" viewBox="0 0 200 120" fill="none">
        <rect x="25" y="25" width="150" height="70" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M40,60 L70,45 L100,65 L130,35 L160,55" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="130" cy="35" r="4" fill="currentColor" />
        <circle cx="160" cy="55" r="3" fill="currentColor" />
        <circle cx="70" cy="45" r="3" fill="currentColor" />
      </svg>
    )
  }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook scroll progress for target container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Smooth out progression using a spring
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20
  });

  return (
    <section 
      id="process" 
      ref={containerRef}
      className="relative py-28 bg-white text-slate-900 border-t border-slate-200 overflow-hidden grid-bg-light"
    >
      {/* Lights */}
      <div className="absolute top-1/2 left-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Spatial Workflow
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mb-4">
            How We Execute
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            Our step-by-step cartography, geodatabase, and spatial intelligence pipeline.
          </p>
        </div>

        {/* Central timeline track container */}
        <div className="relative w-full">
          
          {/* Scroll-bound central line (Desktop only) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-[30px] hidden lg:block pointer-events-none">
            <svg 
              className="w-full h-full"
              viewBox="0 0 30 800" 
              fill="none" 
              preserveAspectRatio="none"
            >
              {/* Core static path track */}
              <path 
                d="M 15,0 L 15.1,800" 
                stroke="rgba(0,0,0,0.05)" 
                strokeWidth="2" 
              />
              {/* Dynamic scrolling path */}
              <motion.path 
                d="M 15,0 L 15.1,800" 
                stroke="url(#timeline-glow)" 
                strokeWidth="3.5" 
                style={{ pathLength }} 
              />
              <defs>
                <linearGradient id="timeline-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Timeline Steps layout */}
          <div className="space-y-24 lg:space-y-36 relative">
            {STEPS.map((step, idx) => {
              const StepIcon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center justify-between gap-8 relative ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  
                  {/* Left Column (Details) */}
                  <div className={`w-full lg:w-[45%] text-left flex flex-col justify-center ${
                    isEven ? "lg:text-right lg:items-end" : "lg:items-start"
                  }`}>
                    {/* Badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-xs font-bold text-primary">0{idx + 1}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">STAGE_PROCESS</span>
                    </div>

                    <h3 className="font-outfit text-xl sm:text-2xl font-black text-slate-950 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-md">
                      {step.description}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-sm">
                      {step.details}
                    </p>
                  </div>

                  {/* Center Node (Desktop only indicator spacer) */}
                  <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center z-10">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center group shadow-md">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125" />
                    </div>
                  </div>

                  {/* Right Column (Illustration) */}
                  <div className="w-full lg:w-[45%] flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      className="w-full max-w-[340px] p-6 rounded-3xl bg-slate-50 border border-slate-200/60 shadow-[0_15px_40px_rgba(0,0,0,0.02)] relative overflow-hidden group hover:border-primary/25 transition-all duration-300"
                    >
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <StepIcon className="w-5 h-5" style={{ color: step.color }} />
                          <Navigation className="w-3.5 h-3.5 text-slate-400 transform rotate-45" />
                        </div>
                        <div className="bg-slate-900 rounded-2xl p-2 flex items-center justify-center">
                          {step.svgGraphic}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
