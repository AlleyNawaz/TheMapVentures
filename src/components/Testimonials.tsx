"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "The Map Ventures transformed our municipal spatial planning. Their landslide susceptibility model was incredibly accurate and key to our zoning updates.",
    author: "Dr. Farhan Malik",
    role: "Senior Environmental Analyst",
    org: "National Disaster Management Authority"
  },
  {
    quote: "Their web-mapping dashboard allowed our field teams to coordinate surveys in real-time. Extremely professional GIS database engineering.",
    author: "Ayesha Khan",
    role: "Director of GIS Systems",
    org: "Urban Development Agency"
  },
  {
    quote: "Building a complex housing portal with PostGIS integration seemed daunting, but they delivered a super-fast platform ahead of schedule. Outstanding service.",
    author: "Mohammad Ali",
    role: "Chief Technology Officer",
    org: "Capital Land Ventures"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (autoplay) {
      timerRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoplay]);

  const handleNext = () => {
    setAutoplay(false);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setAutoplay(false);
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="relative py-24 bg-bg-deep overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-bg-coords opacity-20 pointer-events-none" />

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Endorsements
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative min-h-[260px] md:min-h-[220px] flex items-center justify-center"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.98, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full p-8 md:p-12 rounded-3xl glass-panel border border-white/5 shadow-2xl bg-bg-dark/45 text-center relative flex flex-col justify-center items-center"
            >
              {/* Large quote mark */}
              <Quote className="w-12 h-12 text-primary/10 absolute top-6 left-6" />

              <p className="font-sans text-base sm:text-lg md:text-xl text-text-slate/90 italic leading-relaxed max-w-3xl mb-8">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </p>

              <div>
                <h4 className="font-outfit font-bold text-text-white text-lg">
                  {TESTIMONIALS[current].author}
                </h4>
                <p className="text-xs text-text-slate/65 mt-1 font-mono uppercase tracking-wider">
                  {TESTIMONIALS[current].role} &bull; <span className="text-primary">{TESTIMONIALS[current].org}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-[-16px] md:left-[-40px] p-2.5 rounded-full bg-bg-dark/80 border border-white/5 text-text-slate hover:text-text-white hover:border-primary/40 transition-colors shadow-lg"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-[-16px] md:right-[-40px] p-2.5 rounded-full bg-bg-dark/80 border border-white/5 text-text-slate hover:text-text-white hover:border-primary/40 transition-colors shadow-lg"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setAutoplay(false);
                setCurrent(idx);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                current === idx ? "bg-primary w-6" : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
