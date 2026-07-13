"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Map, 
  Layout, 
  Database, 
  Smartphone, 
  TrendingUp, 
  Satellite,
  Building,
  Leaf,
  ShieldAlert,
  MapPin,
  Sprout,
  Heart,
  Plus,
  Minus
} from "lucide-react";

interface ServiceItem {
  icon: React.ElementType;
  title: string;
  description: string;
  details: string;
  subItems: string[];
  svgContent: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    icon: Map,
    title: "Bespoke Map Creation & Design",
    description: "Professional cartographic design, layout styling, and publication-ready map production.",
    details: "We translate complex datasets into high-fidelity print and digital maps using industry-standard guidelines and clean custom typography.",
    subItems: ["Cartographic Styling", "Vector Layout Design", "Print Optimization", "Multi-format Exports (PDF, SVG)"],
    svgContent: (
      <svg className="w-full h-32 text-primary" viewBox="0 0 200 120" fill="none">
        <rect x="20" y="20" width="160" height="80" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <line x1="20" y1="40" x2="180" y2="40" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="20" y1="80" x2="180" y2="80" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="60" y1="20" x2="60" y2="100" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="140" y1="20" x2="140" y2="100" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        <circle cx="100" cy="60" r="15" stroke="currentColor" strokeWidth="1.5" />
        <path d="M90 60 L110 60 M100 50 L100 70" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    icon: Layout,
    title: "Interactive Dashboards & Web Maps",
    description: "Custom web mapping platforms, real-time analytics hubs, and custom data filters.",
    details: "Empower your organization with interactive web maps, temporal dashboards, and live analytical visualizations running on Mapbox GL JS and Leaflet.",
    subItems: ["Mapbox / Leaflet Integration", "Dynamic Attribute Filtering", "Spatial Heatmaps", "Real-time Vector Tiles"],
    svgContent: (
      <svg className="w-full h-32 text-secondary" viewBox="0 0 200 120" fill="none">
        <rect x="15" y="15" width="170" height="90" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <rect x="25" y="25" width="100" height="50" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        <rect x="135" y="25" width="40" height="22" rx="2" stroke="currentColor" strokeWidth="1" />
        <rect x="135" y="53" width="40" height="22" rx="2" stroke="currentColor" strokeWidth="1" />
        <path d="M30 65 L60 45 L90 55 L115 35" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="115" cy="35" r="2.5" fill="currentColor" />
      </svg>
    )
  },
  {
    icon: Database,
    title: "Spatial Database Development",
    description: "Enterprise spatial database solutions with PostgreSQL/PostGIS setup and query tuning.",
    details: "Architecting structured relational databases, optimizing spatial join queries, and building fast geometric indexing systems.",
    subItems: ["PostgreSQL & PostGIS Setup", "GIST Spatial Indexing", "Geoprocessing Pipelines", "Database Tuning"],
    svgContent: (
      <svg className="w-full h-32 text-accent" viewBox="0 0 200 120" fill="none">
        <ellipse cx="100" cy="35" rx="45" ry="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M55 35 V55 C55 62 75 67 100 67 C125 67 145 62 145 55 V35" stroke="currentColor" strokeWidth="1.5" />
        <path d="M55 55 V75 C55 82 75 87 100 87 C125 87 145 82 145 75 V55" stroke="currentColor" strokeWidth="1.5" />
        <path d="M55 75 V95 C55 102 75 107 100 107 C125 107 145 102 145 95 V75" stroke="currentColor" strokeWidth="1.5" />
        <line x1="100" y1="35" x2="100" y2="95" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
      </svg>
    )
  },
  {
    icon: Smartphone,
    title: "GIS Web & Mobile Applications",
    description: "Modern, high-performance geospatial applications with offline capabilities.",
    details: "We build cross-platform mobile trackers and custom client apps supporting offline vector map rendering, coordinates recording, and map geofencing.",
    subItems: ["Cross-platform GPS", "Vector Tile Rendering", "Offline Local Cache DB", "Geofencing Notifications"],
    svgContent: (
      <svg className="w-full h-32 text-primary" viewBox="0 0 200 120" fill="none">
        <rect x="75" y="15" width="50" height="90" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="95" r="3" stroke="currentColor" strokeWidth="1" />
        <rect x="82" y="25" width="36" height="60" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="100" cy="50" r="10" stroke="currentColor" strokeWidth="1.2" />
        <line x1="100" y1="50" x2="110" y2="40" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    icon: TrendingUp,
    title: "Spatial Data Analysis",
    description: "Advanced spatial analytics, decision models, and geographic pattern profiling.",
    details: "Processing vector overlay datasets, identifying hot-spots clusters, performing proximity buffers, and building routing network graphs.",
    subItems: ["Network Routing Analysis", "Kernel Density Heatmaps", "Multi-criteria Decision Models", "Proximity Bounding"],
    svgContent: (
      <svg className="w-full h-32 text-secondary" viewBox="0 0 200 120" fill="none">
        <circle cx="60" cy="40" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="140" cy="30" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="70" r="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="130" cy="90" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="95" r="7" stroke="currentColor" strokeWidth="1.5" />
        <line x1="66" y1="42" x2="92" y2="65" stroke="currentColor" strokeWidth="1" />
        <line x1="134" y1="35" x2="108" y2="65" stroke="currentColor" strokeWidth="1" />
        <line x1="107" y1="76" x2="125" y2="86" stroke="currentColor" strokeWidth="1" />
        <line x1="57" y1="91" x2="92" y2="74" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    icon: Satellite,
    title: "Satellite Imagery Processing",
    description: "Remote sensing workflows, classification models, and vegetation indexing.",
    details: "Temporal raster processing using Landsat 8/9 and Sentinel-2 inputs to extract LULC changes, crop yields indices, and crisis destruction patterns.",
    subItems: ["NDVI & NDWI Indexing", "LULC Land Segmentation", "Crisis Damage Mapping", "Sentinel & Landsat Pipelines"],
    svgContent: (
      <svg className="w-full h-32 text-accent" viewBox="0 0 200 120" fill="none">
        <path d="M60 40 C60 15, 140 15, 140 40 C140 65, 60 65, 60 40 Z" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="100" cy="40" r="18" stroke="currentColor" strokeWidth="1.5" />
        <line x1="100" y1="40" x2="100" y2="90" stroke="currentColor" strokeWidth="1.5" className="animate-pulse" />
        <path d="M85 90 L115 90 L100 105 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }
];

const FOCUS_AREAS = [
  { name: "Real Estate", icon: Building, desc: "Interactive parcel management, pricing maps, and municipal spatial databases." },
  { name: "Environment", icon: Leaf, desc: "Forest degradation, carbon indexing, and hydrological flow modeling." },
  { name: "Disaster Management", icon: ShieldAlert, desc: "Landslide susceptibility indexing, earthquake buffer risks, and structural hazard maps." },
  { name: "Urban Planning", icon: MapPin, desc: "Zoning boundaries, demographic growth indices, and utility pipeline routing." },
  { name: "Agriculture", icon: Sprout, desc: "Precision crop monitoring, soil moisture indexing, and temporal yield mapping." },
  { name: "Social Impact", icon: Heart, desc: "District-level poverty indexes, crime density mapping, and social protection hubs." }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <section id="services" className="relative py-28 bg-slate-50 text-slate-900 grid-bg-light border-t border-slate-200">
      
      {/* Decorative Blur Spot */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-left mb-20">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Core Solutions
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Enterprise Spatial Capabilities
          </h2>
          <p className="text-slate-500 mt-3 text-base sm:text-lg max-w-xl">
            We build precise analytics structures, data pipelines, and custom dashboards. Hover over our core vectors to explore sub-capabilities.
          </p>
        </div>

        {/* Expanding Accordion List */}
        <div className="border-t border-slate-200 divide-y divide-slate-200 mb-28">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`py-8 transition-all duration-300 relative ${
                  isHovered ? "bg-white px-6 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-slate-200/50" : ""
                }`}
              >
                {/* Accordion Row Header */}
                <div className="flex items-center justify-between cursor-pointer select-none">
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-slate-400 font-bold">
                      0{index + 1}
                    </span>
                    <div className={`p-2 rounded-xl border transition-colors ${
                      isHovered ? "bg-primary/10 border-primary/20 text-primary" : "bg-slate-100 border-slate-200 text-slate-600"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-outfit text-lg sm:text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>
                  </div>

                  <div className="text-slate-400">
                    {isHovered ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </div>

                {/* Animated Expanding Details */}
                <AnimatePresence initial={false}>
                  {isHovered && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 pl-14 items-center">
                        {/* Text descriptions */}
                        <div className="md:col-span-7 text-left space-y-4">
                          <p className="text-sm text-slate-600 leading-relaxed font-sans">
                            {service.details}
                          </p>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                            {service.subItems.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span className="text-xs font-semibold text-slate-700">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Interactive SVG Diagram */}
                        <div className="md:col-span-5 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 p-4">
                          {service.svgContent}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Focus Areas Subsection */}
        <div className="pt-20 border-t border-slate-200">
          <div className="text-left mb-16">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-2 block font-mono">
              Operational Focus
            </span>
            <h3 className="font-outfit text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Sectors We Serve
            </h3>
            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Applying specialized geographic mapping and analysis across key industries.
            </p>
          </div>

          {/* Bento-style sector cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area, i) => {
              const AreaIcon = area.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:border-primary/25 hover:shadow-lg transition-all duration-300 flex flex-col text-left justify-between h-full group"
                >
                  <div className="flex flex-col">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-5">
                      <AreaIcon className="w-5 h-5" />
                    </div>
                    <span className="font-outfit text-sm font-bold text-slate-950 mb-2">
                      {area.name}
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {area.desc}
                    </p>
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
