"use client";

import React, { useState } from "react";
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
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Subscription error:", err);
      setStatus("error");
      setErrorMessage("Connection failed. Please try again.");
    }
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
            <div className="flex gap-3 mb-6">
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
            <form onSubmit={handleSubscribe} className="relative w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                disabled={status === "submitting"}
                placeholder="john.doe@company.com"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-primary/50 text-xs text-slate-900 placeholder-slate-300 shadow-sm disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="absolute right-2.5 top-2.5 p-1 rounded bg-slate-950 border border-slate-800 hover:bg-primary hover:border-primary text-white transition-all cursor-pointer disabled:opacity-50"
                aria-label="Subscribe"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>
            {status === "success" && (
              <p className="text-[10px] text-emerald-600 mt-2 font-semibold">
                Successfully subscribed!
              </p>
            )}
            {status === "error" && (
              <p className="text-[10px] text-rose-500 mt-2 font-semibold">
                {errorMessage || "Please enter a valid email address."}
              </p>
            )}
            {status === "submitting" && (
              <p className="text-[10px] text-slate-400 mt-2 font-semibold font-mono animate-pulse">
                Subscribing...
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left select-none">
            <p className="text-[10px] text-slate-400 font-semibold">
              &copy; {new Date().getFullYear()} The Map Ventures. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-slate-200">|</span>
            <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
              <span>Website designed & built by</span>
              <a
                href="https://www.AliNawaz.site"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline transition-all font-bold"
              >
                Ali Nawaz
              </a>
              <span className="text-slate-200">•</span>
              <span className="relative group inline-block">
                <button className="text-[10px] text-slate-400 font-bold hover:text-primary transition-all cursor-pointer">
                  Colophon
                </button>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3.5 w-[340px] p-5 bg-white border border-slate-200/85 rounded-2xl shadow-[0_15px_45px_rgba(15,23,42,0.12)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 text-left flex gap-5 select-none">
                  {/* Left Column: Tech Stack */}
                  <span className="flex flex-col gap-2.5 w-[45%] shrink-0">
                    <span className="flex items-center gap-2 text-[10px] text-slate-600 font-semibold">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                      </svg>
                      <span>Next.js 15 for code</span>
                    </span>
                    <span className="flex items-center gap-2 text-[10px] text-slate-600 font-semibold">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                      </svg>
                      <span>Tailwind v4 for styling</span>
                    </span>
                    <span className="flex items-center gap-2 text-[10px] text-slate-600 font-semibold">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                      </svg>
                      <span>Framer Motion for motion</span>
                    </span>
                    <span className="flex items-center gap-2 text-[10px] text-slate-600 font-semibold">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span>TypeScript for safety</span>
                    </span>
                  </span>
                  {/* Right Column: Details */}
                  <span className="text-[10px] text-slate-500 font-sans leading-relaxed border-l border-slate-100 pl-4 flex items-center">
                    Outfit for headlines, Inter for body copy, plus Lucide React icons for spatial details & flourishes.
                  </span>
                  
                  {/* Tooltip triangle point */}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-slate-200/80 rotate-45 -mt-1.5" />
                </span>
              </span>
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
