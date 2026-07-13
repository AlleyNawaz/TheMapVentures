"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Send, Crosshair } from "lucide-react";

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative bg-slate-50 text-slate-900 border-t border-slate-200 pt-24 pb-8 overflow-hidden grid-bg-light">
      
      {/* Decorative Blur lights */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col text-left">
            <Link
              href="/"
              className="flex items-center gap-2.5 group cursor-pointer mb-6"
            >
              <img
                src="/Logo/The Map Ventures Logo.png"
                alt="The Map Ventures Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 max-w-sm">
              We provide professional GIS and Remote Sensing services while delivering precise, innovative, and impactful geospatial solutions globally.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/the-map-ventures"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary/50 transition-colors shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col text-left">
            <h4 className="font-outfit text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 font-mono">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-600 font-semibold">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Solutions", href: "/services" },
                { name: "Showcases", href: "/projects" },
                { name: "Workflow", href: "/workflow" },
                { name: "Contact", href: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Case Studies */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="font-outfit text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 font-mono">
              Case Showcases
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-600 font-semibold">
              <li>
                <Link href="/projects#landslides" className="hover:text-primary transition-colors">
                  Landslides Analysis
                </Link>
              </li>
              <li>
                <Link href="/projects#domestic-violence" className="hover:text-primary transition-colors">
                  Violence Incident Map
                </Link>
              </li>
              <li>
                <Link href="/projects#historical-terrorism" className="hover:text-primary transition-colors">
                  Historical Terrorism Dash
                </Link>
              </li>
              <li>
                <Link href="/projects#housing-portal" className="hover:text-primary transition-colors">
                  Housing Society Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter sign-up */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="font-outfit text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 font-mono">
              Subscribe to Updates
            </h4>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Receive quarterly publications on GEE scripts and coordinate models.
            </p>
            <div className="relative w-full">
              <input
                type="email"
                placeholder="john.doe@company.com"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-primary/50 text-xs text-slate-900 placeholder-slate-300 shadow-sm"
              />
              <button
                className="absolute right-2.5 top-2.5 p-1 rounded bg-slate-950 border border-slate-800 hover:bg-primary hover:border-primary text-white transition-all cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left select-none">
            <p className="text-[10px] text-slate-400 font-semibold">
              &copy; {new Date().getFullYear()} The Map Ventures. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-slate-200">|</span>
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-400">
              <Crosshair className="w-3 h-3 text-primary" />
              <span>LAT: 33.6844° N | LON: 73.0479° E</span>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-primary/50 text-[10px] font-bold tracking-wider text-slate-600 hover:text-slate-950 transition-all shadow-sm cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
