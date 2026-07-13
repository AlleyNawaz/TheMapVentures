import React from "react";
import Projects from "@/components/Projects";
import FeaturedMaps from "@/components/FeaturedMaps";

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen pt-24 selection:bg-primary/30 selection:text-text-white bg-white">
      <main>
        <Projects />
        <FeaturedMaps />
      </main>
    </div>
  );
}
