import React from "react";
import Process from "@/components/Process";

export default function WorkflowPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-12 selection:bg-primary/30 selection:text-text-white bg-white">
      <main>
        <Process />
      </main>
    </div>
  );
}
