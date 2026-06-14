"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detection based on section position
      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.href.replace("#", ""));
        return {
          id: item.href.replace("#", ""),
          offset: el ? el.offsetTop - 120 : 0,
          height: el ? el.offsetHeight : 0,
        };
      });

      const currentScroll = window.scrollY;
      const active = sections.find(
        (sec) => currentScroll >= sec.offset && currentScroll < sec.offset + sec.height
      );

      if (active) {
        setActiveSection(active.id);
      } else if (currentScroll < 100) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 90; // offset for sticky navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl transition-all duration-300 rounded-full ${
          scrolled
            ? "bg-bg-dark/70 backdrop-blur-md border border-primary/20 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent border border-white/5"
        }`}
      >
        <div className="px-6 py-3 md:py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]">
              <Compass className="w-5 h-5 animate-pulse-slow" />
              <div className="absolute inset-0 rounded-lg bg-primary blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
            </div>
            <span className="font-outfit font-bold text-lg md:text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-text-white via-text-white to-primary/80">
              THE MAP VENTURES
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all rounded-full ${
                    isActive ? "text-text-white" : "text-text-slate/80 hover:text-text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="hidden lg:flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-text-white bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 rounded-full border border-primary/40 shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(124,58,237,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 group"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-slate hover:text-text-white md:hidden hover:bg-white/5 rounded-full transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg-deep/95 backdrop-blur-lg flex flex-col justify-center items-center md:hidden"
          >
            <motion.nav
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="flex flex-col gap-6 text-center"
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-2xl font-semibold font-outfit text-text-slate hover:text-text-white active:text-primary transition-colors py-2"
                >
                  {item.name}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.05 }}
                className="mt-4 px-8 py-3 text-lg font-bold text-text-white bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_20px_rgba(37,99,235,0.3)]"
              >
                Schedule Consultation
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
