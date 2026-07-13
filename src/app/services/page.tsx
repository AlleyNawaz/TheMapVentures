import React from "react";
import Services from "@/components/Services";
import Technologies from "@/components/Technologies";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen pt-24 selection:bg-primary/30 selection:text-text-white bg-white">
      <main>
        <Services />
        <Technologies />
      </main>
    </div>
  );
}
