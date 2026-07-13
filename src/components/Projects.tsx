"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Play, Monitor } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  link: string;
  image: string;
  color: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "landslides",
    title: "Factors Affecting Landslides",
    category: "Spatial Analysis",
    description: "Multi-criteria spatial analysis identifying slope susceptibility and elevation risk patterns.",
    longDescription: "Reconstructing spatial vulnerability profiles for the Balakot valley. We combined digital elevation models (SRTM DEM), slope calculations, and structural fault buffers to map high-susceptibility landslide hazard zones.",
    technologies: ["ArcGIS Pro", "Google Earth Engine", "Python", "QGIS"],
    link: "https://themapventures.github.io/Gee_Projects/Landslide.html",
    image: "/Projects/FactorsAffectingLandslide .png",
    color: "rgba(245, 158, 11, 0.08)"
  },
  {
    id: "domestic-violence",
    title: "Domestic Violence Heatmap Pakistan",
    category: "Geospatial Intelligence",
    description: "District-level incident density mapping and temporal cluster visualization.",
    longDescription: "A statistical spatial dashboard analyzing reported incidents of violence against women. We mapped regional density points using Leaflet, PostGIS databases, and kernel density estimation to help support social protection networks.",
    technologies: ["PostGIS", "Leaflet", "React", "Pandas"],
    link: "https://themapventures.github.io/Cases_of_Domestic_Violence_n_Terror_Attacks/cases_of_violence_against_women_heatmap_with_custom_legend.html",
    image: "/Projects/DomesticViolenceHeatmapPakistan.png",
    color: "rgba(239, 68, 68, 0.08)"
  },
  {
    id: "historical-terrorism",
    title: "Historical Terrorism Dashboard",
    category: "Web Mapping",
    description: "Interactive historical analytics platform showcasing global spatial clusters and timelines.",
    longDescription: "A high-performance map dashboard cataloging historical events (1975-2017). Users can query, animate, and filter incidents based on temporal trends, weapons, and geographical cluster coordinates.",
    technologies: ["Next.js", "Mapbox GL JS", "D3.js", "Node.js"],
    link: "https://youtube.com/shorts/MUymvuqy3ls",
    image: "/Projects/HistoricalTerrorismDashboard.png",
    color: "rgba(139, 92, 246, 0.08)"
  },
  {
    id: "housing-portal",
    title: "Housing Society Portal",
    category: "Land Information Systems",
    description: "GIS-enabled land management system for parcel query and inventory tracking.",
    longDescription: "An interactive cadastral mapping platform designed for housing registries. Real estate engineers can query specific parcel geometries, track ownership histories, and view updated inventory stats in real-time.",
    technologies: ["PostGIS", "Leaflet", "Next.js", "Tailwind CSS"],
    link: "https://themapventures.github.io/Housing_Portal/housing_dashboard_updated.html",
    image: "/Projects/HousingSocietyPortal.png",
    color: "rgba(16, 185, 129, 0.08)"
  }
];

export default function Projects() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-28 bg-slate-50/50 text-slate-900 border-t border-slate-200">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-left mb-24">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Spatial Showcases
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Featured Projects
          </h2>
          <p className="text-slate-500 mt-3 text-base sm:text-lg max-w-xl">
            A selective deck of geoportals, database indexes, and remote sensing maps built for research, social welfare, and land monitoring.
          </p>
        </div>

        {/* Case Studies Deck */}
        <div className="space-y-20">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const isVideoProject = project.link.endsWith(".mp4") || project.link.includes("youtube.com") || project.link.includes("youtu.be");

            return (
              <div 
                key={project.id} 
                id={project.id}
                className={`flex flex-col gap-8 lg:gap-12 items-center relative group p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/60 shadow-[0_15px_40px_rgba(0,0,0,0.01)] hover:border-slate-300 transition-all duration-300 scroll-mt-28 ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                
                {/* Details Column */}
                <div className="w-full lg:w-[42%] text-left flex flex-col justify-center shrink-0">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold font-mono tracking-widest text-primary uppercase px-2 py-0.5 rounded bg-primary/10">
                      {project.category}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <span className="text-[9px] font-mono text-slate-400">THE MAP VENTURES</span>
                  </div>

                  <h3 className="font-outfit text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans mb-4">
                    {project.description}
                  </p>
                  
                  <p className="text-xs text-slate-500 leading-relaxed font-sans mb-6">
                    {project.longDescription}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2.5 py-1 bg-slate-100 border border-slate-200/60 rounded text-[9px] font-mono text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  {isVideoProject ? (
                    <button
                      onClick={() => setSelectedVideo(project.link)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold font-outfit text-white bg-slate-950 hover:bg-primary transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)] cursor-pointer w-fit"
                    >
                      <Play className="w-3.5 h-3.5 fill-white text-white" />
                      <span>Watch Case Video</span>
                    </button>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold font-outfit text-white bg-slate-950 hover:bg-primary transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)] cursor-pointer w-fit"
                    >
                      <span>Launch Geoportal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Mockup Column */}
                <div className="w-full lg:w-[58%] flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    onClick={() => {
                      if (isVideoProject) {
                        setSelectedVideo(project.link);
                      } else {
                        window.open(project.link, "_blank", "noopener,noreferrer");
                      }
                    }}
                    className="w-full rounded-2xl bg-white border border-slate-200/60 shadow-[0_15px_40px_rgba(15,23,42,0.03)] overflow-hidden cursor-pointer select-none group/mockup hover:border-slate-300 transition-all duration-300"
                  >
                    {/* Premium Mac Window controls bar */}
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/60 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                      </div>
                      <div className="h-4 w-40 rounded bg-slate-200/50 flex items-center justify-center font-mono text-[7px] text-slate-400">
                        {project.id}.mapventures.io
                      </div>
                      <Monitor className="w-3.5 h-3.5 text-slate-400" />
                    </div>

                    {/* Screenshot Area */}
                    <div className="relative aspect-[5/3] w-full overflow-hidden bg-slate-50 flex items-center justify-center">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/mockup:scale-[1.02]"
                      />

                      {/* Interactive overlay play button if video */}
                      {isVideoProject && (
                        <div className="absolute inset-0 bg-slate-950/15 group-hover/mockup:bg-slate-950/25 transition-colors duration-300 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-primary/95 shadow-2xl flex items-center justify-center text-white scale-90 group-hover/mockup:scale-100 transition-transform duration-300">
                            <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video rounded-3xl border border-white/10 bg-bg-deep overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 border border-white/10 text-text-slate hover:text-white transition-all shadow-md cursor-pointer"
                aria-label="Close video player"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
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
