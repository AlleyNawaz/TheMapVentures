import React from "react";
import About from "@/components/About";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-12 selection:bg-primary/30 selection:text-text-white bg-white">
      <main>
        <About />
      </main>
    </div>
  );
}
