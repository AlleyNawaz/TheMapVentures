"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Layers, Database, Sparkles } from "lucide-react";

const LEADERSHIP = [
  {
    name: "Zubair Abdullah",
    role: "Managing Director",
    image: "/Pictures_of_Directors/Zubair.png",
    description: "Spearheading enterprise GIS solutions and remote sensing initiatives with over a decade of space industry coordination."
  },
  {
    name: "Hassan Masood",
    role: "Director Operations",
    image: "/Pictures_of_Directors/Hassan.png",
    description: "Directing operational GIS pipelines and ensuring seamless cartographic product delivery."
  },
  {
    name: "Umer Safdar",
    role: "Director Strategy",
    image: "/Pictures_of_Directors/Umer.png",
    description: "Aligning spatial intelligence insights with corporate strategy and municipal growth initiatives."
  },
  {
    name: "Ali Nawaz",
    role: "Full Stack Web Developer",
    image: "/Pictures_of_Directors/AliNawaz.jpeg",
    description: "Developing high-performance spatial dashboards, interactive web portals, and API integrations."
  }
];

const SPECIALISTS = [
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
    role: "Business Dev Manager",
    initials: "IL"
  },
  {
    name: "Ahmed Ayaz Tahir",
    role: "UI/UX Designer",
    initials: "AT"
  }
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden w-full border-b border-slate-200/50">
      
      {/* 1. Problem Section (Light Mode Vibe) */}
      <div className="relative py-28 bg-white text-slate-900 grid-bg-light">
        <div className="w-[92%] max-w-6xl mx-auto">
          {/* Tagline */}
          <div className="text-left mb-12">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase block mb-3 font-mono">
              The Spatial Challenge
            </span>
            <h2 className="font-outfit text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-950">
              Spatial data is scattered. <br />
              We resolve the chaos.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Split Left: Large Editorial Problems */}
            <div className="lg:col-span-7 space-y-12">
              <p className="text-lg sm:text-xl text-slate-600 font-sans leading-relaxed font-medium">
                Nearly 80% of enterprise information carries geographic markers. Yet most organizations leave it trapped in static layouts, incompatible databases, and unindexed grids. They remain blind to their coordinates.
              </p>

              {/* Grid lists (Alexein Metrics style) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
                <div className="text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 rounded bg-red-100 text-red-600">
                      <AlertCircle className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Siloed Data</span>
                  </div>
                  <h4 className="font-outfit text-3xl font-extrabold text-slate-900 mb-1">80%</h4>
                  <p className="text-xs text-slate-500 leading-normal font-sans font-medium">
                    of spatial logs are trapped inside unorganized tables and flat layouts.
                  </p>
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 rounded bg-amber-100 text-amber-600">
                      <Layers className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Preparation Loss</span>
                  </div>
                  <h4 className="font-outfit text-3xl font-extrabold text-slate-900 mb-1">4.2 Days</h4>
                  <p className="text-xs text-slate-500 leading-normal font-sans font-medium">
                    wasted per cycle prepping multi-band rasters instead of analyzing.
                  </p>
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 rounded bg-blue-100 text-blue-600">
                      <Database className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Deployment Gap</span>
                  </div>
                  <h4 className="font-outfit text-3xl font-extrabold text-slate-900 mb-1">90%</h4>
                  <p className="text-xs text-slate-500 leading-normal font-sans font-medium">
                    of custom GIS models remain isolated from modern web application interfaces.
                  </p>
                </div>
              </div>
            </div>

            {/* Split Right: Animated Spatial Wireframe Illustration */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="absolute w-64 h-64 rounded-full bg-primary/5 blur-[70px] pointer-events-none" />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-[340px] aspect-square rounded-3xl border border-slate-200/60 bg-slate-50/50 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 flex flex-col justify-between overflow-hidden relative select-none"
              >
                {/* Lat/long grid decoration */}
                <div className="absolute inset-0 grid-bg-light opacity-50" />
                
                <div className="flex items-center justify-between z-10">
                  <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">MAP_GRID_V1</span>
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>

                {/* Overlapping spheres SVG drawing */}
                <div className="my-auto py-4 flex justify-center z-10">
                  <svg className="w-48 h-32" viewBox="0 0 200 120" fill="none">
                    <circle cx="100" cy="60" r="45" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
                    <circle cx="80" cy="50" r="35" stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.8" />
                    <line x1="80" y1="50" x2="100" y2="60" stroke="#3b82f6" strokeWidth="1" />
                    
                    <g>
                      <circle cx="80" cy="50" r="3" fill="#8b5cf6" />
                      <circle cx="100" cy="60" r="3" fill="#3b82f6" />
                      <circle cx="120" cy="80" r="3.5" fill="#10b981" />
                      <line x1="100" y1="60" x2="120" y2="80" stroke="#10b981" strokeWidth="1" />
                    </g>
                    
                    <path d="M 40,60 Q 100,20 160,60" stroke="#3b82f6" strokeWidth="0.8" strokeOpacity="0.5" />
                    <path d="M 40,65 Q 100,100 160,65" stroke="#8b5cf6" strokeWidth="0.8" strokeOpacity="0.5" />
                  </svg>
                </div>

                <div className="flex justify-between items-end z-10">
                  <div className="text-left">
                    <div className="text-[8px] font-mono text-slate-400">COORDS RESOLUTION</div>
                    <div className="text-[10px] font-mono font-bold text-slate-800">33.7294° N, 73.0497° E</div>
                  </div>
                  <div className="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-[8px] font-bold">
                    ACTIVE
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Team Bento Section (Light Gray Cohesive Theme) */}
      <div className="relative py-28 bg-slate-50 text-slate-900 border-t border-slate-200 grid-bg-light">
        {/* Soft Spotlights */}
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 w-[40vw] h-[40vw] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-[92%] max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
              Geospatial Minds
            </span>
            <h3 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mb-4">
              Meet the Team
            </h3>
            <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto">
              A cohesive team combining decades of expertise in GIS workflows, Earth Engine analysis, and custom application engineering.
            </p>
          </div>

          {/* Group 1: Leadership & Engineers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {LEADERSHIP.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative rounded-3xl p-6 sm:p-8 border border-slate-200/60 bg-white hover:border-primary/25 shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex flex-col text-left">
                  {/* Photo */}
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 mb-6 shrink-0 bg-slate-100 flex items-center justify-center relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <h4 className="font-outfit text-lg sm:text-xl font-bold text-slate-950 mb-1">
                    {member.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-primary uppercase mb-4">
                    {member.role}
                  </p>
                  
                  <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4 max-w-sm">
                    {member.description}
                  </p>
                </div>

                {/* Subtitle / decoration icon */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                  <span className="text-[8px] font-mono text-slate-400">THE MAP VENTURES</span>
                  <Sparkles className="w-3.5 h-3.5 text-primary opacity-30" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Group 2: Specialists & Analysts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SPECIALISTS.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i + 4) * 0.05 }}
                className="relative rounded-2xl p-5 border border-slate-200/60 bg-white hover:border-primary/20 shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex flex-col text-left">
                  {/* Initials Fallback */}
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 mb-4 shrink-0 bg-slate-100 flex items-center justify-center relative">
                    <div className="w-full h-full bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center font-outfit font-black text-sm text-primary uppercase select-none">
                      {member.initials}
                    </div>
                  </div>

                  <h4 className="font-outfit text-base font-bold text-slate-950 mb-0.5">
                    {member.name}
                  </h4>
                  <p className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                    {member.role}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-4">
                  <span className="text-[7px] font-mono text-slate-300 font-bold">SPECIALIST</span>
                  <Sparkles className="w-3 h-3 text-primary opacity-20" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
