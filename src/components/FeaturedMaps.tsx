"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ChevronLeft, ChevronRight, X, Image as ImageIcon, Play, Crosshair } from "lucide-react";

interface MapItem {
  title: string;
  description: string;
  src: string;
  videoUrl?: string;
  coords: string;
}

const MAPS: MapItem[] = [
  {
    title: "Agricultural Susceptibility Map of Balakot",
    description: "Spatial profile highlighting agricultural lands vulnerable to landslides and erosion risks in the Balakot valley.",
    src: "/Maps/Agricultral susceptibility Map of Balakot.jpeg",
    coords: "34.5494° N, 73.3497° E"
  },
  {
    title: "Gaza Destruction Map",
    description: "Crisis mapping displaying building damage and structural impacts based on temporal satellite image analysis.",
    src: "/Maps/Gaza Destruction Map.png",
    coords: "31.3547° N, 34.3088° E"
  },
  {
    title: "Incidents of Violence Against Women Map",
    description: "District-level spatial density mapping and incident clustering of reports to support social protection initiatives.",
    src: "/Maps/Incidents of Violence Against Women - Map.png",
    coords: "30.3753° N, 69.3451° E"
  },
  {
    title: "Islamabad LULC Analysis Map",
    description: "Land Use and Land Cover mapping of Islamabad capital territory, outlining urban sprawl and vegetation distribution.",
    src: "/Maps/Islamabad LULC Analysis - Map.png",
    coords: "33.6844° N, 73.0479° E"
  },
  {
    title: "Male vs Female Literacy Comparison Map",
    description: "Comparative spatial disparity visualization analyzing gender literacy rates across Pakistan districts.",
    src: "/Maps/Male_Female_Comparison_Comparison - Map.png",
    coords: "30.0844° N, 70.9079° E"
  },
  {
    title: "Pakistan Literacy Map",
    description: "District-wise literacy rate classification mapping highlighting regional educational gradients.",
    src: "/Maps/Pakistan Literacy Map.png",
    coords: "30.3753° N, 69.3451° E"
  },
  {
    title: "Seismic Hazard Map of Pakistan",
    description: "Peak ground acceleration mapping profiling regional tectonic hazards and structural safety boundaries.",
    src: "/Maps/Seismic Hazard Map of Pakistan.png",
    coords: "30.1543° N, 71.5249° E"
  },
  {
    title: "Historical Terrorism Dashboard Video",
    description: "Video demonstration of the historical terrorism events dashboard mapping global spatial trends and timeline intensities.",
    src: "https://img.youtube.com/vi/MUymvuqy3ls/hqdefault.jpg",
    videoUrl: "https://youtube.com/shorts/MUymvuqy3ls",
    coords: "0.0000° N, 0.0000° E"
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
    <section id="featured-maps" className="relative py-28 bg-slate-50 text-slate-900 border-t border-slate-200 overflow-hidden grid-bg-light">
      {/* Lights */}
      <div className="absolute top-1/2 right-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Cartographic Output
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mb-4">
            Featured Maps Gallery
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto">
            Browse high-precision maps and dynamic dashboards generated through spatial databases and remote sensing.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {MAPS.map((map, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setCurrentIndex(index)}
              className="group relative rounded-3xl bg-white border border-slate-200/60 overflow-hidden transition-all duration-300 hover:border-primary/25 hover:shadow-lg shadow-sm flex flex-col h-full cursor-pointer"
            >
              {/* Image Box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 border-b border-slate-100 shrink-0 flex items-center justify-center">
                <img
                  src={map.src}
                  alt={map.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/80 border border-white/20 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    {map.videoUrl ? (
                      <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                    ) : (
                      <ZoomIn className="w-5 h-5" />
                    )}
                  </div>
                </div>
                
                {/* Visual tag indicator */}
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded border border-white/10 text-[9px] font-mono text-slate-200 flex items-center gap-1">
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
              <div className="p-6 flex flex-col justify-between flex-1 text-left">
                <div>
                  <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-950 mb-2 group-hover:text-primary transition-colors duration-300">
                    {map.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed font-sans mb-4">
                    {map.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 pt-4 border-t border-slate-100 font-mono text-[9px] text-slate-400 mt-auto">
                  <Crosshair className="w-3 h-3 text-primary/65" />
                  <span>{map.coords}</span>
                </div>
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
            className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-xl"
            onClick={() => setCurrentIndex(null)}
          >
            {/* Header Controls */}
            <div 
              className="w-full px-6 py-4 flex items-center justify-between bg-black/40 border-b border-white/5 relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-left max-w-[70%]">
                <h3 className="font-outfit text-lg font-bold text-white truncate">
                  {MAPS[currentIndex].title}
                </h3>
                <p className="text-xs text-slate-400 font-mono hidden sm:block">
                  Map {currentIndex + 1} of {MAPS.length} | Arrow keys to navigate
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentIndex(null)}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Close gallery"
                >
                  <X className="w-4 h-4" />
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
                className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all shadow-lg cursor-pointer"
                aria-label="Previous map"
              >
                <ChevronLeft className="w-5 h-5" />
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
                    className="w-[90vw] max-w-4xl aspect-video border border-white/10 rounded-2xl shadow-2xl"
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
                className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all shadow-lg cursor-pointer"
                aria-label="Next map"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption Overlay */}
            <div 
              className="w-full bg-black/60 px-6 py-6 border-t border-white/5 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-slate-300 text-sm max-w-3xl mx-auto font-sans leading-relaxed">
                {MAPS[currentIndex].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
