"use client";

import React from "react";
import { motion } from "framer-motion";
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
  Heart
} from "lucide-react";

const SERVICES = [
  {
    icon: Map,
    title: "Bespoke Map Creation & Design",
    description: "Professional cartographic design, layout styling, and publication-ready map production tailored to your specific guidelines.",
    color: "from-blue-500/20 to-cyan-500/10",
    glow: "rgba(37, 99, 235, 0.15)",
  },
  {
    icon: Layout,
    title: "Interactive Dashboards & Web Maps",
    description: "Custom web mapping platforms, real-time analytics hubs, and custom data filters integrated with premium map UI.",
    color: "from-purple-500/20 to-pink-500/10",
    glow: "rgba(124, 58, 237, 0.15)",
  },
  {
    icon: Database,
    title: "Spatial Database Development",
    description: "Enterprise spatial database solutions with PostgreSQL/PostGIS. Setup, query optimization, and structured pipelines.",
    color: "from-emerald-500/20 to-teal-500/10",
    glow: "rgba(34, 197, 94, 0.15)",
  },
  {
    icon: Smartphone,
    title: "GIS Web & Mobile Applications",
    description: "Modern, high-performance geospatial applications for web and mobile platforms with offline capabilities.",
    color: "from-amber-500/20 to-orange-500/10",
    glow: "rgba(245, 158, 11, 0.15)",
  },
  {
    icon: TrendingUp,
    title: "Spatial Data Analysis",
    description: "Advanced spatial analytics, multi-criteria decision models, and geographic pattern profiling to support key choices.",
    color: "from-indigo-500/20 to-blue-500/10",
    glow: "rgba(99, 102, 241, 0.15)",
  },
  {
    icon: Satellite,
    title: "Satellite Imagery Processing",
    description: "Remote sensing workflows, classification models, vegetation indexing (NDVI), and imagery resolution enrichment.",
    color: "from-rose-500/20 to-violet-500/10",
    glow: "rgba(244, 63, 94, 0.15)",
  },
];

const FOCUS_AREAS = [
  { name: "Real Estate", icon: Building },
  { name: "Environment", icon: Leaf },
  { name: "Disaster Preparedness & Management", icon: ShieldAlert },
  { name: "Urban Planning", icon: MapPin },
  { name: "Agriculture", icon: Sprout },
  { name: "Social Impact & Development", icon: Heart }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-bg-deep overflow-hidden">
      {/* Grid BG */}
      <div className="absolute inset-0 grid-bg-coords opacity-30 pointer-events-none" />

      {/* Glow shapes */}
      <div className="absolute top-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Core Expertise
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-4">
            Geospatial Services We Offer
          </h2>
          <p className="text-text-slate/85 text-base sm:text-lg">
            We provide full-spectrum GIS, remote sensing, and custom spatial development services to empower data-driven decisions.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                style={{
                  boxShadow: `0 4px 30px rgba(0, 0, 0, 0.2)`
                }}
                className="group relative rounded-2xl p-8 bg-bg-dark/40 border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/20 select-none"
              >
                {/* Background glow hover effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle 220px at center, ${service.glow}, transparent)`
                  }}
                />

                {/* Animated colored bar at the top */}
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-bg-slate border border-white/10 flex items-center justify-center text-primary group-hover:text-text-white group-hover:border-primary/50 transition-colors duration-300 mb-6">
                  <Icon className="w-6 h-6 group-hover:scale-105 transition-transform duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-outfit text-xl font-bold text-text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-slate/80 text-sm leading-relaxed font-sans">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Focus Areas Subsection */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
              Sectors We Serve
            </span>
            <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-text-white tracking-tight">
              Focus Areas
            </h3>
            <p className="text-text-slate/85 mt-3 text-sm sm:text-base">
              Applying spatial methodologies and custom tools across critical engineering and development domains.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {FOCUS_AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-bg-dark/30 border border-white/5 flex flex-col items-center text-center transition-all duration-300 hover:border-primary/20 select-none"
                >
                  <div className="w-11 h-11 rounded-xl bg-bg-slate border border-white/5 flex items-center justify-center text-primary mb-4 transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-outfit text-xs sm:text-sm font-bold text-text-white">
                    {area.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
