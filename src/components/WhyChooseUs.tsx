"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Settings, Truck } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Accurate Analysis",
    description: "Advanced geospatial methodologies ensuring precision mapping and scientific integrity.",
    color: "border-primary/20 hover:border-primary/60",
    iconColor: "text-primary",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    description: "Utilizing industry-leading GIS tools, cloud computing, and automated remote sensing workflows.",
    color: "border-secondary/20 hover:border-secondary/60",
    iconColor: "text-secondary",
  },
  {
    icon: Settings,
    title: "Tailored Solutions",
    description: "Custom software integrations and analysis pipelines built around specific client requirements.",
    color: "border-accent/20 hover:border-accent/60",
    iconColor: "text-accent",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Professional project execution, strict quality check parameters, and dedicated post-launch support.",
    color: "border-blue-400/20 hover:border-blue-400/60",
    iconColor: "text-blue-400",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-bg-fine opacity-25 pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
            Why Choose Us
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-4">
            Partner for Spatial Excellence
          </h2>
          <p className="text-text-slate/85 text-base">
            We deliver industry-leading analysis and modern data tools tailored to your exact business objectives.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`group p-8 rounded-2xl bg-bg-slate/40 border ${feature.color} transition-all duration-300 hover:bg-bg-slate/70 flex flex-col`}
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-bg-dark border border-white/5 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="font-outfit text-lg font-bold text-text-white mb-2 font-semibold">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-text-slate/75 text-sm leading-relaxed font-sans">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
