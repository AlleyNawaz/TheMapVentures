"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, AlertCircle, Crosshair } from "lucide-react";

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
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");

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
    setSubmitError("");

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
          setSubmitError(data.message || "Please review your credentials or try again later.");
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
      setSubmitError("Failed to connect to the server. Please check your internet connection.");
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-white text-slate-900 grid-bg-light border-t border-slate-200">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-[-10%] w-[380px] h-[380px] rounded-full bg-primary/5 blur-[95px] pointer-events-none" />

      <div className="relative z-10 w-[92%] max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact details HUD */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-3 block font-mono">
                Initiate Project
              </span>
              <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight mb-6">
                Start a Spatial Project with Us
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-8 font-sans">
                Ready to transform your datasets into geographic assets? Send us your requirements, and our GIS engineers will reach out to analyze the parameters.
              </p>

              {/* Direct links list */}
              <div className="space-y-4">
                <a
                  href="mailto:themapventures@gmail.com"
                  className="flex items-center gap-4 group p-4 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-primary/25 transition-all duration-300 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400">Email Address</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-950 mt-0.5">themapventures@gmail.com</h4>
                  </div>
                </a>

                <a
                  href="tel:+923337726190"
                  className="flex items-center gap-4 group p-4 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-primary/25 transition-all duration-300 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-text-white transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400">Phone Number</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-950 mt-0.5">+92 333 7726190</h4>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/company/the-map-ventures"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-4 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-primary/25 transition-all duration-300 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/60 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-text-white transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400">LinkedIn Profile</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-950 mt-0.5">Connect on LinkedIn</h4>
                  </div>
                </a>
              </div>
            </div>

            {/* Coordinates HUD overlay */}
            <div className="mt-12 p-5 rounded-2xl bg-slate-50 border border-slate-200/60 text-[9px] font-mono text-slate-400 flex items-start gap-3 max-w-sm hidden lg:flex select-none">
              <Crosshair className="w-5 h-5 text-primary shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-bold text-slate-600">SYS CONFIG MODULE: ACTIVE</span> <br />
                LOCATION: ISLAMABAD, PK | EPSG: 4326 <br />
                SMTP_RELAY: themapventures@gmail.com
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Glass Card Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50/50 border border-slate-200/80 shadow-[0_15px_40px_rgba(0,0,0,0.02)] relative backdrop-blur-md">
              
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center flex flex-col items-center justify-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce mb-6" />
                    <h3 className="font-outfit text-2xl font-extrabold text-slate-950 tracking-tight mb-3">
                      Request Dispatched
                    </h3>
                    <p className="text-slate-500 max-w-sm mx-auto leading-relaxed text-sm">
                      Your inquiry has been compiled and emailed successfully. A GIS engineer will reach out to analyze your parameters.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-8 px-6 py-2.5 rounded-full text-xs font-bold font-outfit text-text-white bg-slate-950 hover:bg-primary transition-all cursor-pointer"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    {status === "error" && (
                      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-xs flex flex-col items-start gap-1">
                        <div className="flex items-center gap-2 font-bold">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>Dispatch Failed</span>
                        </div>
                        <span className="pl-6 text-slate-500">{submitError || "Please review your credentials or try again later."}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* First Name */}
                      <div className="flex flex-col text-left relative">
                        <label htmlFor="firstName" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                          <span>First Name *</span>
                          {focusedField === "firstName" && <span className="text-primary text-[8px]">LOC: 0x01</span>}
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("firstName")}
                          onBlur={() => setFocusedField(null)}
                          className={`px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder-slate-300 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm ${
                            errors.firstName ? "border-red-400" : "border-slate-200"
                          } ${focusedField === "firstName" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""}`}
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <span className="text-red-500 text-[10px] mt-1.5 block font-sans font-medium">{errors.firstName}</span>
                        )}
                      </div>

                      {/* Last Name */}
                      <div className="flex flex-col text-left relative">
                        <label htmlFor="lastName" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                          <span>Last Name</span>
                          {focusedField === "lastName" && <span className="text-primary text-[8px]">LOC: 0x02</span>}
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("lastName")}
                          onBlur={() => setFocusedField(null)}
                          className={`px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm ${
                            focusedField === "lastName" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""
                          }`}
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="flex flex-col text-left relative">
                        <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                          <span>Email Address *</span>
                          {focusedField === "email" && <span className="text-primary text-[8px]">LOC: 0x03</span>}
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          className={`px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder-slate-300 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm ${
                            errors.email ? "border-red-400" : "border-slate-200"
                          } ${focusedField === "email" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""}`}
                          placeholder="john.doe@company.com"
                        />
                        {errors.email && (
                          <span className="text-red-500 text-[10px] mt-1.5 block font-sans font-medium">{errors.email}</span>
                        )}
                      </div>

                      {/* Organization */}
                      <div className="flex flex-col text-left relative">
                        <label htmlFor="organization" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                          <span>Organization</span>
                          {focusedField === "organization" && <span className="text-primary text-[8px]">LOC: 0x04</span>}
                        </label>
                        <input
                          type="text"
                          id="organization"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("organization")}
                          onBlur={() => setFocusedField(null)}
                          className={`px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm ${
                            focusedField === "organization" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""
                          }`}
                          placeholder="e.g. Acme Corp"
                        />
                      </div>
                    </div>

                    {/* Service Required */}
                    <div className="flex flex-col text-left relative">
                      <label htmlFor="service" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                        <span>Service Required *</span>
                        {focusedField === "service" && <span className="text-primary text-[8px]">LOC: 0x05</span>}
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("service")}
                        onBlur={() => setFocusedField(null)}
                        className={`px-4 py-3 rounded-xl bg-white border text-slate-900 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm appearance-none ${
                          errors.service ? "border-red-400" : "border-slate-200"
                        } ${focusedField === "service" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""}`}
                      >
                        <option value="" disabled>Select a spatial service</option>
                        <option value="Bespoke Map Creation & Design">Bespoke Map Creation & Design</option>
                        <option value="Interactive Dashboards & Web Maps">Interactive Dashboards & Web Maps</option>
                        <option value="Spatial Database Development">Spatial Database Development</option>
                        <option value="GIS Web & Mobile Applications">GIS Web & Mobile Applications</option>
                        <option value="Full Stack Web Development">Full Stack Web Development</option>
                        <option value="API & Database Integrations">API & Database Integrations</option>
                        <option value="Spatial Data Analysis">Spatial Data Analysis</option>
                        <option value="Satellite Imagery Processing">Satellite Imagery Processing</option>
                      </select>
                      {errors.service && (
                        <span className="text-red-500 text-[10px] mt-1.5 block font-sans font-medium">{errors.service}</span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col text-left relative">
                      <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center justify-between">
                        <span>Message *</span>
                        {focusedField === "message" && <span className="text-primary text-[8px]">LOC: 0x06</span>}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        className={`px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder-slate-300 focus:outline-none focus:border-primary/50 transition-all font-sans text-sm resize-none ${
                          errors.message ? "border-red-400" : "border-slate-200"
                        } ${focusedField === "message" ? "shadow-[0_0_20px_rgba(59,130,246,0.08)]" : ""}`}
                        placeholder="Detail your project coordinates, bands files, or map expectations..."
                      />
                      {errors.message && (
                        <span className="text-red-500 text-[10px] mt-1.5 block font-sans font-medium">{errors.message}</span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-4 rounded-xl font-outfit font-bold text-sm text-text-white bg-slate-950 hover:bg-primary transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
                    >
                      <span>{status === "submitting" ? "Encoding..." : "Send Consultation Request"}</span>
                      {status !== "submitting" && <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
