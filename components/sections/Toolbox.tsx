"use client";

import React from "react";
import { skillCategories } from "@/data/skills";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Terminal, Code2, Brain } from "lucide-react";

export const Toolbox: React.FC = () => {
  return (
    <section id="skills" className="py-24 border-t border-stone-200/80 dark:border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-900 border border-stone-300/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono mb-3">
              <Code2 className="w-3.5 h-3.5 text-stone-600 dark:text-zinc-400" />
              <span>02 / TECHNICAL TOOLBOX & ROADMAP</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white font-sans tracking-tight">
              Skills & Active Learning
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md font-sans leading-relaxed">
            Languages, computer science fundamentals, and artificial intelligence architectures I am actively mastering.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] p-6 sm:p-7 flex flex-col justify-between transition-all backdrop-blur-xl group shadow-sm hover:shadow-xl hover:shadow-stone-900/5"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-200/80 dark:border-white/[0.06]">
                  <div>
                    <h3 className="text-base font-bold font-sans text-stone-900 dark:text-white">
                      {category.label}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-zinc-400 font-sans mt-0.5">
                      {category.description}
                    </p>
                  </div>
                  <span className="text-xs text-stone-600 dark:text-zinc-400 font-mono px-2.5 py-1 rounded bg-stone-100 dark:bg-zinc-800/80 border border-stone-200 dark:border-white/[0.05]">
                    {category.skills.length} topics
                  </span>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-stone-50/80 dark:bg-zinc-950/60 hover:bg-white dark:hover:bg-zinc-800/60 border border-stone-200/60 dark:border-white/[0.04] hover:border-stone-300 dark:hover:border-white/[0.1] transition-all"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-stone-200/80 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200 border border-stone-300/80 dark:border-white/[0.06]">
                            <IconRenderer
                              name={skill.iconName}
                              className="w-3.5 h-3.5"
                            />
                          </div>
                          <span className="text-sm font-semibold text-stone-900 dark:text-zinc-200 font-sans">
                            {skill.name}
                          </span>
                        </div>
                        <Badge
                          variant={
                            skill.level === "Advanced"
                              ? "emerald"
                              : skill.level === "Proficient"
                              ? "lime"
                              : "outline"
                          }
                          size="sm"
                        >
                          {skill.level}
                        </Badge>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-zinc-400 font-sans pl-8 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
