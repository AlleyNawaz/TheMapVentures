import React from "react";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-12 selection:bg-primary/30 selection:text-text-white bg-white">
      <main>
        <Contact />
      </main>
    </div>
  );
}
