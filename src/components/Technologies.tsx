"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Database, Code2, Cloud } from "lucide-react";

// Categorized technologies
const TECH_DATA = [
  {
    category: "GIS",
    icon: Layers,
    description: "Enterprise cartographic design, geographical indexing, and vector spatial mapping.",
    items: [
      { name: "ArcGIS Pro", level: "Enterprise" },
      { name: "QGIS Desktop", level: "Open Source" },
      { name: "PostGIS / PostgreSQL", level: "Database" },
      { name: "Mapbox GL JS", level: "Web SDK" },
      { name: "Leaflet", level: "Web SDK" }
    ]
  },
  {
    category: "Remote Sensing",
    icon: Database,
    description: "Multi-band multispectral satellite imagery analysis, raster processing, and indices.",
    items: [
      { name: "Sentinel-2", level: "ESA Copernicus" },
      { name: "Landsat 8/9", level: "USGS" },
      { name: "Google Earth Engine", level: "Cloud Platform" },
      { name: "SAGA / GRASS GIS", level: "Raster Processing" },
      { name: "ERDAS IMAGINE", level: "Raster Processing" },
      { name: "ENVI", level: "Image Analysis" }
    ]
  },
  {
    category: "Development",
    icon: Code2,
    description: "Modern stack for high-performance geospatial platforms and web services.",
    items: [
      { name: "Next.js (App Router)", level: "Framework" },
      { name: "React", level: "Library" },
      { name: "TypeScript", level: "Language" },
      { name: "Python", level: "Data Science" },
      { name: "Node.js", level: "Runtime" }
    ]
  },
  {
    category: "Cloud",
    icon: Cloud,
    description: "Hosting and cloud compute orchestration for scalable GIS data streams.",
    items: [
      { name: "AWS (S3 / EC2)", level: "Infrastructure" },
      { name: "Google Cloud Platform", level: "Infrastructure" },
      { name: "Microsoft Azure", level: "Infrastructure" }
    ]
  }
];

export default function Technologies() {
  const [activeCategory, setActiveCategory] = useState("GIS");

  const activeData = TECH_DATA.find(t => t.category === activeCategory) || TECH_DATA[0];
  const ActiveIcon = activeData.icon;

  return (
    <section id="technologies" className="relative py-24 bg-bg-deep overflow-hidden">
      {/* Fine grid overlay */}
      <div className="absolute inset-0 grid-bg-coords opacity-20 pointer-events-none" />

      {/* Radial blur accents */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Our Tech Stack
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-4">
            Technologies We Master
          </h2>
          <p className="text-text-slate/85 text-base sm:text-lg">
            We build solutions using industry-standard geospatial tools, cloud platforms, and modern development frameworks.
          </p>
        </div>

        {/* Tab & Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Tab Selector Links */}
          <div className="lg:col-span-4 space-y-3">
            {TECH_DATA.map((tech) => {
              const IconComp = tech.icon;
              const isActive = tech.category === activeCategory;
              return (
                <button
                  key={tech.category}
                  onClick={() => setActiveCategory(tech.category)}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl border text-left transition-all duration-300 relative ${
                    isActive
                      ? "bg-bg-dark border-primary/30 shadow-[0_4px_20px_rgba(37,99,235,0.1)]"
                      : "bg-bg-dark/40 border-white/5 hover:border-white/10 hover:bg-bg-dark/70"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                    isActive 
                      ? "bg-primary/20 border-primary text-primary" 
                      : "bg-bg-slate border-white/5 text-text-slate/60"
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-outfit font-bold ${isActive ? "text-text-white" : "text-text-slate/80"}`}>
                      {tech.category}
                    </h3>
                    <span className="text-[11px] text-text-slate/60 font-sans line-clamp-1 mt-0.5">
                      {tech.description}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeBorderGlow"
                      className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-primary to-secondary rounded-r-2xl"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Technology Showcase Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="p-8 sm:p-10 rounded-3xl bg-bg-dark border border-white/5 shadow-2xl relative overflow-hidden"
              >
                {/* HUD Coordinates indicator */}
                <div className="absolute top-4 right-6 text-[9px] font-mono text-primary/45 hidden sm:block">
                  SYS_QUERY: {activeCategory.toUpperCase()}_DEV_STACK
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <ActiveIcon className="w-6 h-6 text-primary" />
                  <h3 className="font-outfit text-2xl font-extrabold text-text-white tracking-tight">
                    {activeCategory} Stack
                  </h3>
                </div>

                <p className="text-text-slate/90 leading-relaxed font-sans mb-8">
                  {activeData.description}
                </p>

                {/* Sub items display list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeData.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-4 bg-bg-slate/50 border border-white/5 rounded-xl hover:border-primary/20 transition-colors duration-300"
                    >
                      <span className="font-outfit text-sm font-bold text-text-white">
                        {item.name}
                      </span>
                      <span className="px-2.5 py-0.5 bg-primary/10 border border-primary/25 rounded-md text-[9px] font-mono font-semibold text-primary uppercase">
                        {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
