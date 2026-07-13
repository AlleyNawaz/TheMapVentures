"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Workflow", href: "/workflow" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 py-4 transition-all duration-300">
      <div className="w-[92%] max-w-6xl mx-auto">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-white/80 border-slate-200 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              : "bg-white/30 border-transparent backdrop-blur-sm"
          }`}
        >
          {/* Logo Brand */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <img
              src="/Logo/The Map Ventures Logo.png"
              alt="The Map Ventures Logo"
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Center Navigation links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-slate-600 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold font-outfit text-white bg-slate-950 hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)] cursor-pointer"
            >
              <span>Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-full bg-slate-100 text-slate-700 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute top-20 inset-x-0 mx-auto w-[92%] z-40 md:hidden"
          >
            <div className="rounded-3xl bg-white/95 border border-slate-200 p-6 backdrop-blur-lg shadow-2xl space-y-4">
              <div className="flex flex-col gap-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-sm font-semibold p-2.5 rounded-xl transition-all text-left ${
                        isActive ? "bg-slate-100/50 text-primary" : "text-slate-700 hover:text-primary hover:bg-slate-100/50"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3 rounded-2xl text-xs font-bold font-outfit text-white bg-slate-950 hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
