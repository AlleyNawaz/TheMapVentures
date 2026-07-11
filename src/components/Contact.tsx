"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";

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

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = "First name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.service) {
      newErrors.service = "Please select a service.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          organization: "",
          service: "",
          message: "",
        });
        setErrors({});
      } else {
        if (data.errors) {
          setErrors(data.errors);
          setStatus("idle");
        } else {
          setStatus("error");
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none" />

      {/* Decorative gradient blur */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-[105px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="text-left">
              <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-3 block">
                Get in Touch
              </span>
              <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-white tracking-tight mb-6">
                Start a Spatial <br className="hidden sm:inline" />
                Project with Us
              </h2>
              <p className="text-text-slate/85 text-base leading-relaxed mb-8 font-sans">
                Ready to transform your datasets into geographic assets? Send us your requirements, and our GIS engineers will reach out to analyze the parameters.
              </p>

              {/* Information anchors */}
              <div className="space-y-6">
                <a
                  href="mailto:themapventures@gmail.com"
                  className="flex items-center gap-4 group p-4 rounded-xl bg-bg-slate/30 border border-white/5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-text-slate/50">Email Address</span>
                    <h4 className="text-sm font-bold text-text-white mt-0.5">themapventures@gmail.com</h4>
                  </div>
                </a>

                <a
                  href="tel:+923337726190"
                  className="flex items-center gap-4 group p-4 rounded-xl bg-bg-slate/30 border border-white/5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-text-white transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-text-slate/50">Phone Number</span>
                    <h4 className="text-sm font-bold text-text-white mt-0.5">+92 333 7726190</h4>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/company/the-map-ventures"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-4 rounded-xl bg-bg-slate/30 border border-white/5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-text-white transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-text-slate/50">LinkedIn Profile</span>
                    <h4 className="text-sm font-bold text-text-white mt-0.5 flex items-center gap-1">
                      Connect on LinkedIn
                    </h4>
                  </div>
                </a>
              </div>
            </div>
            
            {/* Coordinate grid details HUD */}
            <div className="mt-12 p-4 rounded-xl bg-bg-slate/20 border border-white/5 text-[9px] font-mono text-text-slate/60 hidden lg:block">
              SYS CONFIG PARAMETERS <br />
              LOCATION: ISLAMABAD, PK <br />
              SECURE_SSL: TRUE | SMTP_RELAY: ONLINE
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 sm:p-10 rounded-3xl bg-bg-dark border border-white/5 shadow-2xl relative"
            >
              {status === "success" ? (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="w-16 h-16 text-accent animate-bounce mb-6" />
                  <h3 className="font-outfit text-2xl font-extrabold text-text-white tracking-tight mb-3">
                    Thank you!
                  </h3>
                  <p className="text-text-slate max-w-md mx-auto leading-relaxed">
                    Your inquiry has been sent successfully.<br />We&apos;ll contact you shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-8 px-6 py-2.5 rounded-full text-xs font-semibold bg-bg-slate border border-white/10 hover:border-primary/50 text-text-white transition-all cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {status === "error" && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/35 text-red-400 text-xs flex flex-col items-start gap-1">
                      <div className="flex items-center gap-2 font-bold">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Something went wrong.</span>
                      </div>
                      <span className="pl-6 text-text-slate/85">Please try again later.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col text-left">
                      <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                        First Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`px-4 py-3 rounded-xl bg-bg-slate/50 border text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm ${
                          errors.firstName ? "border-red-500/50" : "border-white/5"
                        }`}
                        placeholder="John"
                      />
                      {errors.firstName && (
                        <span className="text-red-400 text-[11px] mt-1.5 block font-sans">{errors.firstName}</span>
                      )}
                    </div>

                    <div className="flex flex-col text-left">
                      <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl bg-bg-slate/50 border border-white/5 text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col text-left">
                      <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={`px-4 py-3 rounded-xl bg-bg-slate/50 border text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm ${
                          errors.email ? "border-red-500/50" : "border-white/5"
                        }`}
                        placeholder="john.doe@company.com"
                      />
                      {errors.email && (
                        <span className="text-red-400 text-[11px] mt-1.5 block font-sans">{errors.email}</span>
                      )}
                    </div>

                    <div className="flex flex-col text-left">
                      <label htmlFor="organization" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                        Organization
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl bg-bg-slate/50 border border-white/5 text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm"
                        placeholder="e.g. Acme Corp"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col text-left">
                    <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                      Service Required <span className="text-primary">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`px-4 py-3 rounded-xl bg-bg-slate/50 border text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm appearance-none ${
                        errors.service ? "border-red-500/50" : "border-white/5"
                      }`}
                    >
                      <option value="" disabled className="bg-bg-dark">Select a service</option>
                      <option value="Bespoke Map Creation & Design" className="bg-bg-dark">Bespoke Map Creation & Design</option>
                      <option value="Interactive Dashboards & Web Maps" className="bg-bg-dark">Interactive Dashboards & Web Maps</option>
                      <option value="Spatial Database Development" className="bg-bg-dark">Spatial Database Development</option>
                      <option value="GIS Web & Mobile Applications" className="bg-bg-dark">GIS Web & Mobile Applications</option>
                      <option value="Spatial Data Analysis" className="bg-bg-dark">Spatial Data Analysis</option>
                      <option value="Satellite Imagery Processing" className="bg-bg-dark">Satellite Imagery Processing</option>
                    </select>
                    {errors.service && (
                      <span className="text-red-400 text-[11px] mt-1.5 block font-sans">{errors.service}</span>
                    )}
                  </div>

                  <div className="flex flex-col text-left">
                    <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-text-slate/65 mb-2 font-mono">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`px-4 py-3 rounded-xl bg-bg-slate/50 border text-text-white placeholder-text-slate/35 focus:outline-none focus:border-primary/70 transition-all font-sans text-sm resize-none ${
                        errors.message ? "border-red-500/50" : "border-white/5"
                      }`}
                      placeholder="Tell us about your project parameters, spatial datasets, or requirements..."
                    />
                    {errors.message && (
                      <span className="text-red-400 text-[11px] mt-1.5 block font-sans">{errors.message}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 rounded-xl font-outfit font-bold text-sm text-text-white bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 shadow-[0_4px_20px_rgba(37,99,235,0.2)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.3)] transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                  >
                    <span>{status === "submitting" ? "Sending..." : "Send Consultation Request"}</span>
                    {status !== "submitting" && <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
