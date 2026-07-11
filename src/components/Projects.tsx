"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

// Project data structure
const PROJECTS = [
  {
    id: "landslides",
    title: "Factors Affecting Landslides",
    category: "Spatial Analysis",
    description: "Multi-criteria spatial analysis identifying susceptibility factors, elevation slope hazards, and geological risk patterns to mitigate disaster impacts.",
    technologies: ["ArcGIS Pro", "QGIS", "Google Earth Engine", "Python"],
    color: "from-amber-600/20 to-red-600/20",
    borderColor: "group-hover:border-amber-500/35",
    accentColor: "text-amber-400",
    svgType: "elevation",
    link: "https://themapventures.github.io/Gee_Projects/Landslide.html"
  },
  {
    id: "domestic-violence",
    title: "Domestic Violence Heatmap Pakistan",
    category: "Geospatial Intelligence",
    description: "Heatmap density visualization and temporal trend mapping of reported domestic violence cases across administrative districts.",
    technologies: ["PostGIS", "Leaflet", "React", "Python (Pandas)"],
    color: "from-red-600/20 to-purple-600/20",
    borderColor: "group-hover:border-red-500/35",
    accentColor: "text-red-400",
    svgType: "heatmap",
    link: "https://themapventures.github.io/Cases_of_Domestic_Violence_n_Terror_Attacks/cases_of_violence_against_women_heatmap_with_custom_legend.html"
  },
  {
    id: "historical-terrorism",
    title: "Historical Terrorism Dashboard",
    category: "Web Mapping",
    description: "Interactive historical analytics platform (1975-2017) showcasing spatial clusters, temporal trends, and event intensities.",
    technologies: ["Next.js", "Mapbox GL JS", "D3.js", "Node.js"],
    color: "from-purple-600/20 to-blue-600/20",
    borderColor: "group-hover:border-purple-500/35",
    accentColor: "text-purple-400",
    svgType: "dashboard",
    link: "https://youtube.com/shorts/MUymvuqy3ls"
  },
  {
    id: "housing-portal",
    title: "Housing Society Portal",
    category: "Land Information Systems",
    description: "GIS-enabled land management platform for parcel mapping, property boundary tracking, and real-time inventory query.",
    technologies: ["PostGIS", "Leaflet", "Next.js", "Tailwind CSS"],
    color: "from-emerald-600/20 to-teal-600/20",
    borderColor: "group-hover:border-emerald-500/35",
    accentColor: "text-emerald-400",
    svgType: "cadastral",
    link: "https://themapventures.github.io/Housing_Portal/housing_dashboard_updated.html"
  }
];

const CATEGORIES = ["All", "Spatial Analysis", "Geospatial Intelligence", "Web Mapping", "Land Information Systems"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  // Helper to render high-fidelity custom SVG maps per project
  const renderSVGThumbnail = (type: string) => {
    switch (type) {
      case "elevation":
        return (
          <svg className="w-full h-full bg-[#1e293b]" viewBox="0 0 400 240" fill="none">
            <rect width="400" height="240" fill="#1b2537" />
            <path d="M 0,160 Q 100,100 200,160 T 400,130" stroke="#f59e0b" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M 0,180 Q 90,120 200,180 T 400,150" stroke="#d97706" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M 0,200 Q 120,150 200,200 T 400,180" stroke="#b45309" strokeWidth="0.8" strokeOpacity="0.2" />
            {/* Susceptibility zones (high risk areas in red/orange) */}
            <path d="M 120,130 Q 150,110 180,135 Z" fill="#ef4444" fillOpacity="0.15" stroke="#ef4444" strokeWidth="0.8" strokeDasharray="3 3" />
            <path d="M 280,140 Q 300,120 320,145 Z" fill="#ef4444" fillOpacity="0.15" stroke="#ef4444" strokeWidth="0.8" strokeDasharray="3 3" />
            
            {/* Legend Overlay */}
            <rect x="15" y="15" width="130" height="60" rx="4" fill="rgba(2, 6, 23, 0.85)" stroke="rgba(255,255,255,0.05)" />
            <circle cx="28" cy="30" r="4" fill="#ef4444" />
            <text x="40" y="33" fill="#cbd5e1" fontSize="9" fontFamily="monospace">Susceptible Zone</text>
            <circle cx="28" cy="46" r="4" fill="#f59e0b" />
            <text x="40" y="49" fill="#cbd5e1" fontSize="9" fontFamily="monospace">Moderate Slope</text>
            
            {/* Scanning details */}
            <text x="320" y="25" fill="#64748b" fontSize="8" fontFamily="monospace">SRTM GL1 DEM</text>
          </svg>
        );
      case "heatmap":
        return (
          <svg className="w-full h-full bg-[#1e293b]" viewBox="0 0 400 240" fill="none">
            <rect width="400" height="240" fill="#1b2537" />
            {/* Administrative Districts Boundaries */}
            <path d="M 50,40 L 150,30 L 220,90 L 190,160 L 90,180 Z" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <path d="M 150,30 L 280,20 L 350,90 L 220,90 Z" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <path d="M 220,90 L 350,90 L 380,180 L 300,230 L 190,160 Z" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            
            {/* Heat Points (Red Glowing Radial) */}
            <defs>
              <radialGradient id="h-red" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="45%" stopColor="#ef4444" stopOpacity="0.3" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="h-orange" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ec4899" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="210" cy="110" r="50" fill="url(#h-red)" />
            <circle cx="140" cy="140" r="35" fill="url(#h-orange)" />
            <circle cx="310" cy="150" r="45" fill="url(#h-red)" />
            
            <rect x="15" y="15" width="110" height="40" rx="4" fill="rgba(2, 6, 23, 0.85)" stroke="rgba(255,255,255,0.05)" />
            <text x="25" y="27" fill="#cbd5e1" fontSize="9" fontFamily="monospace">KDE Density</text>
            <text x="25" y="42" fill="#ef4444" fontSize="8" fontFamily="monospace">Class: High Alert</text>
          </svg>
        );
      case "dashboard":
        return (
          <svg className="w-full h-full bg-[#1e293b]" viewBox="0 0 400 240" fill="none">
            <rect width="400" height="240" fill="#1b2537" />
            {/* Map Grid */}
            <line x1="20" y1="0" x2="20" y2="240" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="140" y1="0" x2="140" y2="240" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="260" y1="0" x2="260" y2="240" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="380" y1="0" x2="380" y2="240" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            
            {/* Cluster points and connections */}
            <circle cx="100" cy="80" r="4" fill="#a78bfa" />
            <circle cx="120" cy="90" r="2" fill="#a78bfa" />
            <circle cx="210" cy="130" r="5" fill="#818cf8" />
            <circle cx="225" cy="110" r="3" fill="#818cf8" />
            <circle cx="280" cy="70" r="8" fill="none" stroke="#a78bfa" strokeWidth="1.5" className="animate-pulse" />
            <circle cx="280" cy="70" r="3" fill="#a78bfa" />
            
            <line x1="100" y1="80" x2="120" y2="90" stroke="rgba(167, 139, 250, 0.4)" strokeWidth="1" />
            <line x1="120" y1="90" x2="210" y2="130" stroke="rgba(167, 139, 250, 0.3)" strokeWidth="1" />
            <line x1="210" y1="130" x2="280" y2="70" stroke="rgba(129, 140, 248, 0.4)" strokeWidth="1" />

            {/* Mock Charts inside SVG */}
            <rect x="15" y="170" width="370" height="55" rx="4" fill="rgba(2, 6, 23, 0.8)" stroke="rgba(255,255,255,0.05)" />
            <path d="M 25,210 L 80,190 L 140,205 L 200,180 L 260,195 L 320,185 L 375,200" fill="none" stroke="#818cf8" strokeWidth="1.5" />
            <circle cx="200" cy="180" r="2.5" fill="#a78bfa" />
            <text x="25" y="182" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Temporal Clustering Rate</text>
          </svg>
        );
      case "cadastral":
        return (
          <svg className="w-full h-full bg-[#1e293b]" viewBox="0 0 400 240" fill="none">
            <rect width="400" height="240" fill="#1b2537" />
            {/* Cadastral Parcels Grid */}
            <path d="M 30,30 L 110,25 L 120,90 L 40,85 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" />
            <path d="M 110,25 L 190,20 L 205,80 L 120,90 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" />
            <path d="M 40,85 L 120,90 L 130,160 L 50,150 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" />
            <path d="M 120,90 L 205,80 L 220,150 L 130,160 Z" fill="rgba(37, 99, 235, 0.08)" stroke="#2563eb" strokeWidth="1.5" />
            <path d="M 205,80 L 320,70 L 340,140 L 220,150 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" />

            {/* Selected Parcel Marker */}
            <g>
              <circle cx="160" cy="120" r="8" fill="none" stroke="#2563eb" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: "2s" }} />
              <circle cx="160" cy="120" r="3" fill="#2563eb" />
            </g>

            {/* Parcel Information Overlay */}
            <rect x="230" y="15" width="155" height="50" rx="4" fill="rgba(2, 6, 23, 0.9)" stroke="rgba(37, 99, 235, 0.3)" />
            <text x="240" y="29" fill="#2563eb" fontSize="8" fontFamily="monospace" fontWeight="bold">PARCEL ID: #4802-A</text>
            <text x="240" y="42" fill="#94a3b8" fontSize="8" fontFamily="monospace">AREA: 12.45 ACRES</text>
            <text x="240" y="53" fill="#10b981" fontSize="7" fontFamily="monospace">STATUS: RESIDENTIAL</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-bg-slate/50 overflow-hidden">
      {/* Coords BG */}
      <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none" />

      {/* Decorative Blur */}
      <div className="absolute top-1/2 right-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
              Case Studies
            </span>
            <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight">
              Featured Geospatial Projects
            </h2>
            <p className="text-text-slate/85 mt-3 text-base sm:text-lg">
              Explore spatial intelligence and remote sensing applications built for environmental, social, and governmental needs.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-outfit border transition-all duration-300 cursor-pointer ${
                  filter === cat
                    ? "bg-primary border-primary text-text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]"
                    : "bg-bg-dark border-white/5 text-text-slate/60 hover:text-text-white hover:border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col rounded-2xl bg-bg-dark border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/30"
              >
                {/* Custom Gradient BG glow */}
                <div className={`absolute -inset-px bg-gradient-to-tr ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl`} />

                {/* SVG Thumbnail map wrapper */}
                <div 
                  onClick={() => {
                    if (project.link.endsWith(".mp4") || project.link.includes("youtube.com") || project.link.includes("youtu.be")) {
                      setSelectedVideo(project.link);
                    } else {
                      window.open(project.link, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className="w-full aspect-[5/3] overflow-hidden relative border-b border-white/5 text-left cursor-pointer"
                >
                  {renderSVGThumbnail(project.svgType)}
                  
                  {/* Category Badge overlay */}
                  <div className="absolute top-4 left-4 bg-bg-deep/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[10px] font-bold tracking-wider uppercase text-primary">
                    {project.category}
                  </div>
                </div>

                {/* Card details */}
                <div className="p-8 flex flex-col flex-1 relative z-10 text-left">
                  <h3 className="font-outfit text-2xl font-extrabold text-text-white tracking-tight mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-text-slate/85 text-sm sm:text-base leading-relaxed mb-6 font-sans flex-1">
                    {project.description}
                  </p>

                  {/* Technology badging */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-bg-slate/60 border border-white/5 text-[10px] font-mono rounded-md text-text-slate/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Link button */}
                  {project.link.endsWith(".mp4") || project.link.includes("youtube.com") || project.link.includes("youtu.be") ? (
                    <button
                      onClick={() => setSelectedVideo(project.link)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-text-white transition-colors duration-300 cursor-pointer w-fit"
                    >
                      <span>Watch Demo Video</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:text-text-white transition-colors duration-300 cursor-pointer w-fit"
                    >
                      <span>Launch Project</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Video Modal Lightbox */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl border border-white/10 bg-bg-dark overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 border border-white/10 text-text-slate hover:text-text-white transition-all shadow-md cursor-pointer"
                aria-label="Close video player"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {selectedVideo.includes("youtube.com") || selectedVideo.includes("youtu.be") ? (
                <iframe
                  src={`https://www.youtube.com/embed/${
                    selectedVideo.includes("shorts/") 
                      ? selectedVideo.split("shorts/")[1]?.split("?")[0]
                      : selectedVideo.split("v=")[1]?.split("&")[0]
                  }?autoplay=1`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  src={selectedVideo}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
