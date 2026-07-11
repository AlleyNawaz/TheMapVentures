"use client";

import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 90,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="relative bg-bg-deep border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Visual coordinates pattern */}
      <div className="absolute inset-x-0 bottom-0 h-40 grid-bg-coords opacity-10 pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col text-left">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, "home")}
              className="flex items-center gap-2 group cursor-pointer w-fit mb-6"
            >
              <div className="relative w-8 h-8 flex items-center justify-center">
                <img
                  src="/Logo/The Map Ventures Logo.png"
                  alt="The Map Ventures Logo"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="font-outfit font-bold text-lg tracking-wider text-text-white">
                THE MAP VENTURES
              </span>
            </a>
            <p className="text-text-slate/75 text-sm leading-relaxed mb-6 max-w-sm">
              We provide professional GIS and Remote Sensing services while delivering precise, innovative, and impactful geospatial solutions globally.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/the-map-ventures"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-bg-slate border border-white/5 flex items-center justify-center text-text-slate hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col text-left">
            <h4 className="font-outfit font-bold text-sm text-text-white uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              {["Home", "Services", "Projects", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => scrollToSection(e, item.toLowerCase())}
                    className="text-text-slate hover:text-primary transition-colors cursor-pointer"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="font-outfit font-bold text-sm text-text-white uppercase tracking-wider mb-6">
              Services
            </h4>
            <ul className="space-y-3.5 text-sm text-text-slate">
              <li>Bespoke Mapping</li>
              <li>Interactive Dashboards</li>
              <li>Spatial Databases</li>
              <li>GIS Web & Mobile Apps</li>
              <li>Spatial Data Analysis</li>
              <li>Satellite Processing</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="font-outfit font-bold text-sm text-text-white uppercase tracking-wider mb-6">
              Contact Information
            </h4>
            <ul className="space-y-4 text-sm text-text-slate">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:themapventures@gmail.com" className="hover:text-primary transition-colors">
                  themapventures@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+923337726190" className="hover:text-primary transition-colors">
                  +92 333 7726190
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Islamabad, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-slate/60 text-center sm:text-left">
            &copy; {new Date().getFullYear()} The Map Ventures. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-bg-slate border border-white/5 hover:border-primary/50 text-xs font-bold text-text-slate hover:text-text-white transition-all shadow-md"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
