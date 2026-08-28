import React from "react";
import { projectsData } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Sparkles, Terminal } from "lucide-react";

export const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="py-20 border-t border-border-subtle/60 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
              <Terminal className="w-3.5 h-3.5" />
              <span>// 01. SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-sans tracking-tight">
              Featured Systems & Case Studies
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md font-sans leading-relaxed">
            Production-grade systems, high-throughput engines, and full-stack developer tools engineered with real measurable metrics.
          </p>
        </div>

        {/* Project Grid */}
        <ProjectGrid projects={projectsData} />
      </div>
    </section>
  );
};
