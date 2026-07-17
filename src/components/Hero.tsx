"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STATS = [
  { value: "30+", label: "Projects Delivered" },
  { value: "100+", label: "Maps Reconstructed" },
  { value: "95%", label: "Satisfaction Rate" },
];

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // Initialize 60 constellation nodes
    const nodeCount = 60;
    const nodes: Node[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1,
        alpha: Math.random() * 0.3 + 0.15,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Lat/Long Grid coordinates lines in light color
      ctx.strokeStyle = "rgba(9, 13, 31, 0.025)";
      ctx.lineWidth = 1;
      const step = 80;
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

      // 2. Update & Draw Constellation Nodes
      nodes.forEach((node) => {
        // Natural drift
        node.x += node.vx;
        node.y += node.vy;

        // Bounce on borders
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Mouse interaction (repel nodes slightly)
        const dx = mouseRef.current.x - node.x;
        const dy = mouseRef.current.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          const angle = Math.atan2(dy, dx);
          node.x -= Math.cos(angle) * force * 1.5;
          node.y -= Math.sin(angle) * force * 1.5;
        }

        // Draw dot in blue-purple tint
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${node.alpha})`;
        ctx.fill();
      });

      // 3. Connect nodes that are close to each other
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const distance = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (distance < 130) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            const lineAlpha = (130 - distance) / 130 * 0.08;
            ctx.strokeStyle = `rgba(139, 92, 246, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-slate-50/50 border-b border-slate-200/50"
    >
      {/* Interactive canvas backdrop */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-80" />

      {/* Massive radial glows with lower opacity for light background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-primary/5 blur-[120px] z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-secondary/5 blur-[120px] z-0 pointer-events-none" />

      {/* Spatial HUD lines overlay in dark slate tint */}
      <div className="absolute top-10 left-10 w-24 h-[1px] bg-slate-900/5 hidden lg:block" />
      <div className="absolute top-10 left-10 w-[1px] h-24 bg-slate-900/5 hidden lg:block" />
      <div className="absolute bottom-10 right-10 w-24 h-[1px] bg-slate-900/5 hidden lg:block" />
      <div className="absolute bottom-10 right-10 w-[1px] h-24 bg-slate-900/5 hidden lg:block" />

      <div className="relative z-10 w-[92%] max-w-4xl mx-auto flex flex-col items-center justify-center text-center pt-20">

        {/* Huge Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-outfit text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-950 leading-[1.08] mb-6 text-rendering-optimize"
        >
          Mapping the Future of <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
            Spatial Intelligence
          </span>
        </motion.h1>

        {/* Supporting Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed font-sans font-medium"
        >
          Delivering Precise, Innovative, and Impactful GIS and Remote Sensing Solutions. Reconstructing complex spatial databases into enterprise-grade insights.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold font-outfit bg-slate-950 text-white shadow-xl hover:bg-primary hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center gap-1"
          >
            <span>Explore Spatial Cases</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold font-outfit bg-white border border-slate-200 hover:border-primary/45 text-slate-700 hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center"
          >
            Request Consultation
          </Link>
        </motion.div>

        {/* Dynamic Statistics Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-3 gap-6 sm:gap-12 pt-10 border-t border-slate-200/60 w-full max-w-2xl mx-auto justify-items-center"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-black font-outfit text-slate-950 bg-clip-text bg-gradient-to-r from-slate-950 to-primary">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-widest mt-1 font-bold font-mono">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating HUD Lat/Long indicators in gray */}
      <div className="absolute bottom-6 left-6 font-mono text-[9px] text-slate-400 hidden sm:block">
        LAT: 33° 43&apos; 01&quot; N | LON: 73° 04&apos; 01&quot; E
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-slate-400 hidden sm:block">
        ALT: 540M | EPSG: 4326
      </div>
    </section>
  );
}
