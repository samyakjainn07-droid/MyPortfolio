"use client";

import React from "react";
import { personalData } from "@/data/personal";
import { User, MapPin, GraduationCap, Trophy, Sparkles, CheckCircle2 } from "lucide-react";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-stone-200/80 dark:border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-900 border border-stone-300/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5 text-stone-600 dark:text-zinc-400" />
            <span>04 / ABOUT & BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white font-sans tracking-tight">
            Story, Mindset & Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main narrative */}
          <div className="lg:col-span-7 space-y-5 text-stone-700 dark:text-zinc-300 font-sans leading-relaxed text-base">
            {personalData.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            {/* Core Pillars */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.06] shadow-sm">
                <div className="flex items-center gap-2 text-stone-900 dark:text-white font-sans text-xs font-semibold mb-1.5">
                  <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Athletic Grit & Teamwork</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  Years on the football pitch instilled discipline, composure in high-stakes moments, and seamless teamwork.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.06] shadow-sm">
                <div className="flex items-center gap-2 text-stone-900 dark:text-white font-sans text-xs font-semibold mb-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-blue-400" />
                  <span>Analytical Rigor</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  Cracking JEE developed first-principles thinking and perseverance when tackling difficult algorithmic problems.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Details Sidebar Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-zinc-900/70 border border-stone-200/90 dark:border-white/[0.08] backdrop-blur-xl space-y-6 shadow-sm">
              
              <div className="flex items-center justify-between border-b border-stone-200/80 dark:border-white/[0.06] pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-sans text-stone-900 dark:text-white font-semibold">
                    Current Status
                  </span>
                </div>
                <span className="text-xs font-mono text-stone-600 dark:text-zinc-400">
                  DTU Undergrad (Year 1)
                </span>
              </div>

              <div className="space-y-3 font-sans text-xs text-stone-700 dark:text-zinc-300">
                <div className="flex items-center justify-between py-1.5 border-b border-stone-200/60 dark:border-white/[0.04]">
                  <span className="text-stone-500">University:</span>
                  <span className="text-stone-900 dark:text-zinc-200 font-semibold">Delhi Technological University</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-200/60 dark:border-white/[0.04]">
                  <span className="text-stone-500">Degree & Branch:</span>
                  <span className="text-stone-900 dark:text-zinc-200 font-semibold">B.Tech (Information Technology)</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-200/60 dark:border-white/[0.04]">
                  <span className="text-stone-500">Location:</span>
                  <span className="flex items-center gap-1 text-stone-900 dark:text-zinc-200 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-stone-500" />
                    New Delhi, India
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-200/60 dark:border-white/[0.04]">
                  <span className="text-stone-500">Focus Stack:</span>
                  <span className="text-stone-900 dark:text-white font-semibold">C++, Python, AI & ML/DL</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-stone-500">Athletics:</span>
                  <span className="text-amber-700 dark:text-amber-300 font-semibold">State Football Champion</span>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-200/80 dark:border-white/[0.06]">
                <div className="text-xs font-mono text-stone-500 dark:text-zinc-400 mb-2.5 uppercase tracking-wider">
                  Guiding Principles:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "First-Principles Thinking",
                    "Continuous Curiosity",
                    "Athletic Discipline",
                    "Deep Focus",
                    "Relentless Consistency",
                  ].map((val) => (
                    <span
                      key={val}
                      className="text-[11px] font-sans px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]"
                    >
                      {val}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
