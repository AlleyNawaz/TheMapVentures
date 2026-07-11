"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ChevronLeft, ChevronRight, X, Image as ImageIcon, Play } from "lucide-react";

interface MapItem {
  title: string;
  description: string;
  src: string;
  videoUrl?: string;
}

const MAPS: MapItem[] = [
  {
    title: "Agricultural Susceptibility Map of Balakot",
    description: "Spatial profile highlighting agricultural lands vulnerable to landslides and erosion risks in the Balakot valley.",
    src: "/Maps/Agricultral susceptibility Map of Balakot.jpeg"
  },
  {
    title: "Gaza Destruction Map",
    description: "Crisis mapping displaying building damage and structural impacts based on temporal satellite image analysis.",
    src: "/Maps/Gaza Destruction Map.png"
  },
  {
    title: "Incidents of Violence Against Women Map",
    description: "District-level spatial density mapping and incident clustering of reports to support social protection initiatives.",
    src: "/Maps/Incidents of Violence Against Women - Map.png"
  },
  {
    title: "Islamabad LULC Analysis Map",
    description: "Land Use and Land Cover mapping of Islamabad capital territory, outlining urban sprawl and vegetation distribution.",
    src: "/Maps/Islamabad LULC Analysis - Map.png"
  },
  {
    title: "Male vs Female Literacy Comparison Map",
    description: "Comparative spatial disparity visualization analyzing gender literacy rates across Pakistan districts.",
    src: "/Maps/Male_Female_Comparison_Comparison - Map.png"
  },
  {
    title: "Pakistan Literacy Map",
    description: "District-wise literacy rate classification mapping highlighting regional educational gradients.",
    src: "/Maps/Pakistan Literacy Map.png"
  },
  {
    title: "Seismic Hazard Map of Pakistan",
    description: "Peak ground acceleration mapping profiling regional tectonic hazards and structural safety boundaries.",
    src: "/Maps/Seismic Hazard Map of Pakistan.png"
  },
  {
    title: "Historical Terrorism Dashboard Video",
    description: "Video demonstration of the historical terrorism events dashboard mapping global spatial trends and timeline intensities.",
    src: "https://img.youtube.com/vi/MUymvuqy3ls/hqdefault.jpg",
    videoUrl: "https://youtube.com/shorts/MUymvuqy3ls"
  }
];

export default function FeaturedMaps() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") {
        setCurrentIndex(null);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === null ? null : (prev + 1) % MAPS.length));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === null ? null : (prev - 1 + MAPS.length) % MAPS.length));
  };

  return (
    <section id="featured-maps" className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Grid lines pattern */}
      <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none" />

      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Cartographic Output
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-4">
            Featured Maps Gallery
          </h2>
          <p className="text-text-slate/85 text-base sm:text-lg">
            Browse high-precision maps generated through spatial database analysis, satellite image processing, and advanced cartography.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {MAPS.map((map, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setCurrentIndex(index)}
              className="group relative rounded-2xl bg-bg-slate/10 border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/20 hover:bg-bg-slate/20 cursor-pointer flex flex-col h-full"
            >
              {/* Image Box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-dark border-b border-white/5 shrink-0 flex items-center justify-center">
                <img
                  src={map.src}
                  alt={map.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/80 border border-white/20 flex items-center justify-center text-text-white scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    {map.videoUrl ? (
                      <Play className="w-5 h-5 fill-text-white text-text-white ml-0.5" />
                    ) : (
                      <ZoomIn className="w-5 h-5" />
                    )}
                  </div>
                </div>
                
                {/* Visual tag indicator */}
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 text-[9px] font-mono text-text-slate flex items-center gap-1">
                  {map.videoUrl ? (
                    <>
                      <Play className="w-2.5 h-2.5 text-primary fill-primary" />
                      <span>VIDEO_PLAY</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3 h-3 text-primary" />
                      <span>MAP_VIEW</span>
                    </>
                  )}
                </div>
              </div>

              {/* Description Box */}
              <div className="p-6 flex flex-col flex-1 text-left">
                <h3 className="font-outfit text-lg font-bold text-text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {map.title}
                </h3>
                <p className="text-text-slate/75 text-xs sm:text-sm font-sans leading-relaxed flex-1">
                  {map.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md"
            onClick={() => setCurrentIndex(null)}
          >
            {/* Header Controls */}
            <div 
              className="w-full px-6 py-4 flex items-center justify-between bg-black/40 border-b border-white/5 relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-left max-w-[70%]">
                <h3 className="font-outfit text-lg font-bold text-text-white truncate">
                  {MAPS[currentIndex].title}
                </h3>
                <p className="text-xs text-text-slate/60 font-mono hidden sm:block">
                  Map {currentIndex + 1} of {MAPS.length} | Use Left/Right keys to browse
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentIndex(null)}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-slate hover:text-text-white transition-all cursor-pointer"
                  aria-label="Close gallery"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Interactive Map Viewer Area */}
            <div className="flex-1 relative flex items-center justify-center p-4 select-none">
              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-slate hover:text-text-white transition-all shadow-lg cursor-pointer"
                aria-label="Previous map"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Map Image container */}
              <div 
                className="relative max-w-full max-h-[75vh] md:max-h-[80vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {MAPS[currentIndex].videoUrl ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${
                      MAPS[currentIndex].videoUrl!.includes("shorts/") 
                        ? MAPS[currentIndex].videoUrl!.split("shorts/")[1]?.split("?")[0]
                        : MAPS[currentIndex].videoUrl!.split("v=")[1]?.split("&")[0]
                    }?autoplay=1`}
                    className="w-[90vw] max-w-4xl aspect-video border border-white/10 rounded-lg shadow-2xl"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={MAPS[currentIndex].src}
                    alt={MAPS[currentIndex].title}
                    className="max-w-full max-h-[75vh] md:max-h-[80vh] object-contain rounded-lg shadow-2xl border border-white/5 transition-transform duration-300"
                  />
                )}
              </div>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-slate hover:text-text-white transition-all shadow-lg cursor-pointer"
                aria-label="Next map"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption Overlay */}
            <div 
              className="w-full bg-black/60 px-6 py-5 border-t border-white/5 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-text-slate text-sm max-w-3xl mx-auto font-sans leading-relaxed">
                {MAPS[currentIndex].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
