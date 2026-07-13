"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, TrendingUp, Clock, Code } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="relative py-28 bg-white text-slate-900 grid-bg-light border-t border-slate-200">
      
      {/* Glow shapes */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-left mb-20">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
            Spatial Efficiency
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            The Shift to Spatial Intelligence
          </h2>
          <p className="text-slate-500 mt-3 text-base sm:text-lg max-w-xl">
            Compare traditional data cataloging against modern geospatial processing pipelines engineered by The Map Ventures.
          </p>
        </div>

        {/* Before vs. After Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          
          {/* Before Card */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1 rounded bg-red-100 text-red-600">
                  <XCircle className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-red-500 uppercase">Siloed Workflows</span>
              </div>

              <h3 className="font-outfit text-xl font-bold text-slate-950 mb-6">
                Traditional GIS Operations
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-500 font-sans">
                    Flat logs and geospatial indices stored inside disconnected spreadsheets and local folders.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-500 font-sans">
                    Days wasted manually cleaning and calibrating bands for Landsat/Sentinel imagery.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-500 font-sans">
                    Sluggish static maps exported as static PDFs, lacking interactive filters or query hooks.
                  </p>
                </li>
              </ul>
            </div>
            
            <div className="pt-8 border-t border-slate-200 mt-8 font-mono text-[9px] text-slate-400">
              STATUS: Bottlenecked
            </div>
          </motion.div>

          {/* After Card */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-white border border-primary/20 shadow-[0_15px_40px_rgba(59,130,246,0.04)] flex flex-col justify-between text-left relative overflow-hidden"
          >
            {/* Visual glow overlay */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1 rounded bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4 animate-pulse" />
                </div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-emerald-600 uppercase">Map Ventures Pipeline</span>
              </div>

              <h3 className="font-outfit text-xl font-bold text-slate-950 mb-6">
                Spatial Intelligence Integration
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-700 font-sans font-medium">
                    PostGIS database indexing serving coordinates queries in under 150 milliseconds.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-700 font-sans font-medium">
                    Automated indices extraction (NDVI, NDWI) powered by Google Earth Engine scripts.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-700 font-sans font-medium">
                    Polished web portals displaying vector charts and time-series clustering.
                  </p>
                </li>
              </ul>
            </div>
            
            <div className="pt-8 border-t border-slate-200 mt-8 font-mono text-[9px] text-primary flex items-center justify-between">
              <span>STATUS: Optimized</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            </div>
          </motion.div>

        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-slate-200 w-full max-w-4xl mx-auto">
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-2 text-primary">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase">Query Speed</span>
            </div>
            <h4 className="font-outfit text-3xl font-extrabold text-slate-950 mb-1">95%</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              reduction in database search lag compared to standard queries.
            </p>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-2 text-secondary">
              <Clock className="w-4 h-4" />
              <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase">Automation</span>
            </div>
            <h4 className="font-outfit text-3xl font-extrabold text-slate-950 mb-1">4.2 Days</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              saved per imaging process run using Earth Engine cloud workflows.
            </p>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-2 text-emerald-500">
              <Code className="w-4 h-4" />
              <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase">Availability</span>
            </div>
            <h4 className="font-outfit text-3xl font-extrabold text-slate-950 mb-1">100%</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              compatibility with standard serverless web APIs and mobile frameworks.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
