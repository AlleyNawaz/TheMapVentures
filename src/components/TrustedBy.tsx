"use client";

import React from "react";

const PARTNERS = [
  {
    name: "OrbitLabs",
    logo: (
      <svg className="h-6 w-auto text-slate-400 hover:text-primary transition-colors" viewBox="0 0 120 30" fill="currentColor">
        <circle cx="20" cy="15" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="15" r="3" />
        <path d="M12 15 A8 8 0 0 1 28 15" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        <text x="36" y="20" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">ORBITLABS</text>
      </svg>
    )
  },
  {
    name: "SpatiaCorp",
    logo: (
      <svg className="h-6 w-auto text-slate-400 hover:text-primary transition-colors" viewBox="0 0 130 30" fill="currentColor">
        <rect x="10" y="6" width="16" height="6" rx="1" transform="skewX(-15)" />
        <rect x="14" y="14" width="16" height="6" rx="1" transform="skewX(-15)" fillOpacity="0.7" />
        <rect x="18" y="22" width="16" height="6" rx="1" transform="skewX(-15)" fillOpacity="0.4" />
        <text x="44" y="20" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">SPATIACORP</text>
      </svg>
    )
  },
  {
    name: "TerraGIS",
    logo: (
      <svg className="h-6 w-auto text-slate-400 hover:text-primary transition-colors" viewBox="0 0 120 30" fill="currentColor">
        <circle cx="20" cy="15" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <line x1="20" y1="6" x2="20" y2="24" stroke="currentColor" strokeWidth="1.5" />
        <line x1="11" y1="15" x2="29" y2="15" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 10 Q20 15 27 10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M13 20 Q20 15 27 20" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <text x="38" y="20" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">TERRAGIS</text>
      </svg>
    )
  },
  {
    name: "NovaEarth",
    logo: (
      <svg className="h-6 w-auto text-slate-400 hover:text-primary transition-colors" viewBox="0 0 120 30" fill="currentColor">
        <polygon points="20,5 24,14 33,15 26,21 28,30 20,25 12,30 14,21 7,15 16,14" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="20" cy="17" r="4" />
        <text x="40" y="20" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">NOVAEARTH</text>
      </svg>
    )
  },
  {
    name: "GeoCore",
    logo: (
      <svg className="h-6 w-auto text-slate-400 hover:text-primary transition-colors" viewBox="0 0 120 30" fill="currentColor">
        <polygon points="20,6 29,11 29,20 20,25 11,20 11,11" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="20" cy="15" r="3.5" />
        <text x="38" y="20" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">GEOCORE</text>
      </svg>
    )
  }
];

export default function TrustedBy() {
  const listItems = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className="relative py-12 bg-white border-y border-slate-200 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <h3 className="text-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          Trusted by Innovative GIS & Spatial Teams
        </h3>
      </div>

      {/* Marquee horizontal track wrapper */}
      <div className="relative flex w-full overflow-x-hidden">
        {/* Left & Right gradient masks to blend edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Double-track rolling animations */}
        <div className="flex gap-20 items-center justify-around min-w-full shrink-0 animate-marquee py-2">
          {listItems.map((partner, index) => (
            <div key={index} className="flex items-center justify-center shrink-0">
              {partner.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
