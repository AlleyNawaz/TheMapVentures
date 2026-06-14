"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Layers, Globe } from "lucide-react";

// Stats details
const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "100+", label: "Maps Created" },
  { value: "10M+", label: "Spatial Records" },
  { value: "95%", label: "Satisfaction Rate" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeLayer, setActiveLayer] = useState<"satellite" | "heatmap" | "vector">("vector");
  const [coordinate, setCoordinate] = useState({ lat: "33.7294", lng: "73.0931" }); // Islamabad default

  // Coordinate display simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const lat = (33.5 + Math.random() * 0.5).toFixed(4);
      const lng = (73.0 + Math.random() * 0.5).toFixed(4);
      setCoordinate({ lat, lng });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Background Particles and GIS Connection Net Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particles
    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw horizontal & vertical coordinate lines (lat/long grid)
      ctx.strokeStyle = "rgba(37, 99, 235, 0.04)";
      ctx.lineWidth = 1;
      const step = 60;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw & update particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
        ctx.fill();

        // Connect nearby particles to simulate a network
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 90,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-bg-deep"
    >
      {/* Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Decorative gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase mb-6 w-fit"
          >
            <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} />
            <span>Next-Gen Geospatial Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text-white leading-[1.1] mb-6"
          >
            GIS & Remote Sensing Solutions <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              That Drive Better Decisions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-text-slate/90 max-w-xl mb-8 leading-relaxed font-sans"
          >
            We transform spatial data into actionable intelligence through GIS, remote sensing, web mapping, and geospatial analytics. Empower your enterprise with data-driven workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-primary to-secondary text-text-white shadow-[0_4px_20px_rgba(37,99,235,0.25)] hover:shadow-[0_4px_30px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-3 rounded-full text-sm font-bold bg-bg-dark border border-white/10 hover:border-primary/50 text-text-white hover:bg-bg-slate/45 transition-all duration-300"
            >
              Contact Us
            </button>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/5"
          >
            {STATS.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold font-outfit text-text-white bg-clip-text bg-gradient-to-r from-text-white to-primary">
                  {stat.value}
                </span>
                <span className="text-xs text-text-slate/75 uppercase tracking-wide mt-1 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Animated GIS Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-[480px] rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl group"
        >
          {/* Dashboard Header Bar */}
          <div className="px-4 py-3 bg-bg-dark/80 border-b border-white/5 flex items-center justify-between text-xs text-text-slate">
            <div className="flex items-center gap-1.5 font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
              <span>LIVE TRACKING: SYS_ACTIVE</span>
            </div>
            <div className="font-mono text-[10px] text-primary">
              LAT: {coordinate.lat} | LNG: {coordinate.lng}
            </div>
          </div>

          {/* Map Area */}
          <div className="relative w-full h-[calc(100%-88px)] bg-[#03091e] overflow-hidden">
            {/* Grid Coordinates BG */}
            <div className="absolute inset-0 grid-bg-coords opacity-50" />
            <div className="absolute inset-0 grid-bg-fine opacity-30" />

            {/* Satellite Imagery Layer Simulation */}
            {activeLayer === "satellite" && (
              <div className="absolute inset-0 opacity-80 mix-blend-screen transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Mock satellite imagery grid */}
                  <defs>
                    <radialGradient id="sat-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#020617" stopOpacity="0.9" />
                    </radialGradient>
                  </defs>
                  <rect width="100" height="100" fill="url(#sat-glow)" />
                  <path d="M 0,40 Q 25,60 50,25 T 100,50" fill="none" stroke="#22c55e" strokeWidth="0.5" strokeDasharray="1 1" />
                  <circle cx="50" cy="35" r="15" fill="none" stroke="rgba(34, 197, 94, 0.2)" strokeWidth="0.8" />
                  <circle cx="50" cy="35" r="2" fill="#22c55e" />
                </svg>
              </div>
            )}

            {/* Heatmap Layer Simulation */}
            {activeLayer === "heatmap" && (
              <div className="absolute inset-0 opacity-85 transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 400 300">
                  <defs>
                    <radialGradient id="heat1" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.75" />
                      <stop offset="40%" stopColor="#f97316" stopOpacity="0.45" />
                      <stop offset="70%" stopColor="#eab308" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="heat2" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.7" />
                      <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {/* Heat points */}
                  <circle cx="150" cy="120" r="80" fill="url(#heat1)" />
                  <circle cx="280" cy="180" r="90" fill="url(#heat1)" />
                  <circle cx="200" cy="220" r="70" fill="url(#heat2)" />
                </svg>
              </div>
            )}

            {/* Vector Layer Simulation */}
            {activeLayer === "vector" && (
              <div className="absolute inset-0 transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 400 300" fill="none">
                  {/* Simulated vector roads/boundaries */}
                  <path d="M50 0 L180 140 L350 160 L400 300" stroke="#3b82f6" strokeWidth="1.5" strokeOpacity="0.4" />
                  <path d="M0 120 L180 140 L220 300" stroke="#7c3aed" strokeWidth="1.2" strokeOpacity="0.4" />
                  <path d="M120 0 L150 100 L180 140" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
                  
                  {/* Node targets */}
                  <g className="cursor-pointer">
                    <circle cx="180" cy="140" r="8" fill="none" stroke="#22c55e" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: "3s" }} />
                    <circle cx="180" cy="140" r="3" fill="#22c55e" />
                  </g>
                  
                  <g className="cursor-pointer">
                    <circle cx="350" cy="160" r="6" fill="none" stroke="#2563eb" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: "2s" }} />
                    <circle cx="350" cy="160" r="3" fill="#2563eb" />
                  </g>

                  {/* Lat/Long Indicators on Hover */}
                  <line x1="180" y1="0" x2="180" y2="300" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                  <line x1="0" y1="140" x2="400" y2="140" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                </svg>
              </div>
            )}

            {/* Vertical scanning line */}
            <div className="absolute left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary/60 to-transparent pointer-events-none animate-scan" />

            {/* Simulated Radar Sweeper */}
            <div className="absolute top-[140px] left-[180px] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-primary/10 overflow-hidden pointer-events-none">
              <div className="w-full h-full bg-gradient-to-r from-primary/5 to-transparent origin-center animate-radar" style={{ transformOrigin: "50% 50%" }} />
            </div>

            {/* Radar Coordinates HUD Overlay */}
            <div className="absolute bottom-3 left-3 bg-bg-deep/80 backdrop-blur-sm border border-white/5 rounded px-2.5 py-1 text-[9px] font-mono text-text-slate/90 flex flex-col gap-0.5">
              <div>SENS: 45.28 Hz</div>
              <div>RES: 0.25m / PX</div>
              <div>ZOOM: 16.5X</div>
            </div>
          </div>

          {/* Layers Tab Selector */}
          <div className="absolute bottom-0 inset-x-0 h-14 bg-bg-dark/90 border-t border-white/5 px-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-text-white/80 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-primary" /> Active Layers
            </span>
            <div className="flex gap-1 bg-bg-slate p-0.5 rounded-lg border border-white/5">
              {(["vector", "heatmap", "satellite"] as const).map((layer) => (
                <button
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`px-3 py-1.5 rounded-md capitalize font-medium transition-all ${
                    activeLayer === layer
                      ? "bg-primary text-text-white font-semibold shadow-md"
                      : "text-text-slate/60 hover:text-text-slate hover:bg-white/5"
                  }`}
                >
                  {layer}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
