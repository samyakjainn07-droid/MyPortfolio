import React from "react";
import { exploringData } from "@/data/exploring";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Badge } from "@/components/ui/Badge";
import { Compass, Sparkles, ArrowUpRight } from "lucide-react";

export const Exploring: React.FC = () => {
  return (
    <section id="exploring" className="py-20 border-t border-border-subtle/60 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>// 04. EXPERIMENTAL & HORIZONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-sans tracking-tight">
              Currently Exploring
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md font-sans leading-relaxed">
            Emerging research areas, architecture prototypes, and bleeding-edge paradigms I am actively investigating.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exploringData.map((topic) => (
            <div
              key={topic.id}
              className="rounded-2xl bg-surface/70 border border-border-subtle hover:border-violet-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl shadow-lg group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:scale-105 transition-transform">
                    <IconRenderer name={topic.iconName} className="w-5 h-5" />
                  </div>
                  <Badge
                    variant={
                      topic.status === "Building"
                        ? "emerald"
                        : topic.status === "Prototyping"
                        ? "cyan"
                        : "violet"
                    }
                    size="sm"
                  >
                    {topic.status}
                  </Badge>
                </div>

                <h3 className="text-lg sm:text-xl font-bold font-sans text-white group-hover:text-violet-300 transition-colors mb-2">
                  {topic.title}
                </h3>
                <p className="text-sm text-slate-400 font-sans leading-relaxed mb-6">
                  {topic.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-subtle/50">
                {topic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800/80 text-slate-300 border border-slate-750"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
