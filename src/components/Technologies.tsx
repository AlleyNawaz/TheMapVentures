"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Database, Code2, Cloud, Sparkles } from "lucide-react";

interface TechItem {
  name: string;
  category: "GIS" | "Remote Sensing" | "Development" | "Cloud";
  role: string;
  glowColor: string;
  borderColor: string;
}

const TECH_ITEMS: TechItem[] = [
  // GIS
  { name: "ArcGIS Pro", category: "GIS", role: "Enterprise cartography", glowColor: "rgba(59, 130, 246, 0.08)", borderColor: "hover:border-blue-500/30" },
  { name: "QGIS Desktop", category: "GIS", role: "Open-source editing", glowColor: "rgba(59, 130, 246, 0.08)", borderColor: "hover:border-blue-500/30" },
  { name: "PostGIS", category: "GIS", role: "Spatial DB indexes", glowColor: "rgba(59, 130, 246, 0.08)", borderColor: "hover:border-blue-500/30" },
  { name: "Mapbox GL JS", category: "GIS", role: "Widescreen rendering", glowColor: "rgba(59, 130, 246, 0.08)", borderColor: "hover:border-blue-500/30" },
  { name: "Leaflet", category: "GIS", role: "Web overlays API", glowColor: "rgba(59, 130, 246, 0.08)", borderColor: "hover:border-blue-500/30" },

  // Remote Sensing
  { name: "Sentinel-2", category: "Remote Sensing", role: "Multispectral rasters", glowColor: "rgba(139, 92, 246, 0.08)", borderColor: "hover:border-purple-500/30" },
  { name: "Landsat 8/9", category: "Remote Sensing", role: "Thermal bands catalog", glowColor: "rgba(139, 92, 246, 0.08)", borderColor: "hover:border-purple-500/30" },
  { name: "Google Earth Engine", category: "Remote Sensing", role: "Cloud raster compute", glowColor: "rgba(139, 92, 246, 0.08)", borderColor: "hover:border-purple-500/30" },
  { name: "ERDAS IMAGINE", category: "Remote Sensing", role: "Orthorectification run", glowColor: "rgba(139, 92, 246, 0.08)", borderColor: "hover:border-purple-500/30" },
  { name: "ENVI", category: "Remote Sensing", role: "Imagery classification", glowColor: "rgba(139, 92, 246, 0.08)", borderColor: "hover:border-purple-500/30" },

  // Development
  { name: "Python", category: "Development", role: "Pandas & GDAL scripts", glowColor: "rgba(16, 185, 129, 0.08)", borderColor: "hover:border-emerald-500/30" },
  { name: "Next.js", category: "Development", role: "App route portals", glowColor: "rgba(16, 185, 129, 0.08)", borderColor: "hover:border-emerald-500/30" },
  { name: "React", category: "Development", role: "Interactive components", glowColor: "rgba(16, 185, 129, 0.08)", borderColor: "hover:border-emerald-500/30" },
  { name: "TypeScript", category: "Development", role: "Strict compile safety", glowColor: "rgba(16, 185, 129, 0.08)", borderColor: "hover:border-emerald-500/30" },
  { name: "Node.js", category: "Development", role: "Backend mail dispatcher", glowColor: "rgba(16, 185, 129, 0.08)", borderColor: "hover:border-emerald-500/30" },

  // Cloud
  { name: "AWS (S3 / EC2)", category: "Cloud", role: "Secure raster storage", glowColor: "rgba(148, 163, 184, 0.08)", borderColor: "hover:border-slate-500/30" },
  { name: "Google Cloud", category: "Cloud", role: "API compute engines", glowColor: "rgba(148, 163, 184, 0.08)", borderColor: "hover:border-slate-500/30" }
];

const CATEGORIES = [
  { id: "GIS", icon: Layers, desc: "Vector indexing, geographic calculations, and cartographic design layouts." },
  { id: "Remote Sensing", icon: Database, desc: "Landsat/Sentinel preprocessing, NDVI bands, and Earth Engine automation." },
  { id: "Development", icon: Code2, desc: "React mapping dashboards, Python analytical routines, and database scripts." },
  { id: "Cloud", icon: Cloud, desc: "Cloud raster file hosting and serverless application hosting nodes." }
];

export default function Technologies() {
  const [activeCategory, setActiveCategory] = useState<string>("GIS");

  const filteredItems = TECH_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="technologies" className="relative py-28 bg-slate-50 text-slate-900 border-t border-slate-200 overflow-hidden grid-bg-light">
      
      {/* Spotlights */}
      <div className="absolute top-1/2 left-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[380px] h-[380px] rounded-full bg-secondary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Spatial Architecture
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mb-4">
            Geospatial Technology Stack
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto">
            We operate at the intersection of professional GIS suites, remote sensing, and serverless web infrastructure.
          </p>
        </div>

        {/* Tab Selection + Floating Cloud Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: List Categories */}
          <div className="lg:col-span-5 space-y-4 text-left">
            {CATEGORIES.map((cat) => {
              const CatIcon = cat.icon;
              const isActive = cat.id === activeCategory;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 relative flex items-start gap-4 cursor-pointer select-none ${
                    isActive
                      ? "bg-white border-primary/20 shadow-[0_10px_35px_rgba(0,0,0,0.02)]"
                      : "bg-white/40 border-slate-200/60 hover:border-slate-300 hover:bg-white/80"
                  }`}
                >
                  <div className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
                    isActive ? "bg-primary/10 border-primary/20 text-primary" : "bg-slate-50 border-slate-200/60 text-slate-400"
                  }`}>
                    <CatIcon className="w-5 h-5" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className={`font-outfit text-base font-bold ${isActive ? "text-slate-950" : "text-slate-700"}`}>
                      {cat.id}
                    </h3>
                    <p className="text-xs text-slate-500 leading-normal">
                      {cat.desc}
                    </p>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBorder"
                      className="absolute inset-y-0 right-0 w-1 bg-primary rounded-r-2xl"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Floating badges */}
          <div className="lg:col-span-7 relative min-h-[380px] flex items-center justify-center p-6 bg-white border border-slate-200/60 rounded-3xl backdrop-blur-md shadow-sm">
            
            {/* Lat/long decoration lines inside the cloud */}
            <div className="absolute inset-0 grid-bg-light opacity-50 pointer-events-none" />

            <div className="absolute top-4 right-6 font-mono text-[9px] text-slate-400">
              SYS_CLOUD_SHOWCASE: {activeCategory.toUpperCase()}_DEV
            </div>

            {/* Badges cloud container */}
            <div className="flex flex-wrap gap-4 items-center justify-center z-10 max-w-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-wrap gap-4 items-center justify-center"
                >
                  {filteredItems.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      animate={{
                        y: [0, Math.sin(idx * 2) * 5, 0],
                      }}
                      transition={{
                        duration: 3 + (idx % 3),
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.1
                      }}
                      whileHover={{
                        scale: 1.06,
                        y: 0,
                        boxShadow: `0 10px 30px -5px ${item.glowColor}`,
                        transition: { duration: 0.2 }
                      }}
                      className={`px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200/60 transition-colors cursor-pointer select-none flex flex-col text-left justify-between min-w-[140px] max-w-[180px] ${item.borderColor}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-outfit text-sm font-bold text-slate-950">
                          {item.name}
                        </span>
                        <Sparkles className="w-3.5 h-3.5 text-primary opacity-25" />
                      </div>
                      <span className="text-[10px] text-slate-500 leading-normal font-sans">
                        {item.role}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
