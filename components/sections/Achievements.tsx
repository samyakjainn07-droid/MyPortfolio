import React from "react";
import Image from "next/image";
import { achievementsData } from "@/data/achievements";
import { Badge } from "@/components/ui/Badge";
import { Trophy, Award, GraduationCap, Cpu, ArrowRight } from "lucide-react";

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 border-t border-stone-200/80 dark:border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-900 border border-stone-300/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono mb-3">
              <Trophy className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>01 / MILESTONES & HONORS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white font-sans tracking-tight">
              Major Accomplishments
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md font-sans leading-relaxed">
            Key milestones spanning competitive academic exams, athletic championships, and academic journey at DTU.
          </p>
        </div>

        {/* Featured Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Football Championship Card with Real Photo */}
          <div className="lg:col-span-7 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between transition-all backdrop-blur-xl group shadow-sm hover:shadow-xl hover:shadow-stone-900/5 overflow-hidden">
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <Badge variant="amber" size="sm">
                    State Champion
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-stone-900 dark:text-white font-sans group-hover:text-amber-700 dark:group-hover:text-amber-200 transition-colors">
                  State-Level Football Player
                </h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-3">
                  SFA Championships & State Tournaments
                </p>
                <p className="text-sm text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                  Competed at the state level in competitive football championships, earning winner trophies and medals. Developed resilience, peak physical endurance, and split-second tactical decision-making under intense competition.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-2">
                <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                  ⚽ State Tournament Winner
                </span>
                <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                  🏅 SFA Gold Medalist
                </span>
                <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                  🔥 Teamwork & Leadership
                </span>
              </div>
            </div>

            {/* Photo Thumbnail */}
            <div className="relative w-full md:w-48 h-64 md:h-auto shrink-0 rounded-xl overflow-hidden border border-stone-200 dark:border-white/[0.1] bg-stone-200 dark:bg-zinc-950 shadow-sm">
              <Image
                src="/images/football-trophy.jpg"
                alt="Samyak Jain with State Football Trophy"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 inset-x-2 text-center text-[10px] text-white font-medium backdrop-blur-sm bg-black/50 py-1 rounded border border-white/[0.1]">
                🏆 SFA Winner Trophy
              </div>
            </div>
          </div>

          {/* JEE Mains & Advanced Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] p-6 sm:p-8 flex flex-col justify-between transition-all backdrop-blur-xl group shadow-sm hover:shadow-xl hover:shadow-stone-900/5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <Badge variant="emerald" size="sm">
                  Top Percentile
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-stone-900 dark:text-white font-sans group-hover:text-emerald-700 dark:group-hover:text-emerald-200 transition-colors">
                Cracked JEE Mains & Advanced
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-3">
                National Testing Agency & IITs
              </p>
              <p className="text-sm text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                Mastered high-level physics, complex mathematics, and physical/organic chemistry through 2+ years of rigorous problem solving, securing admission into Delhi Technological University (DTU).
              </p>
            </div>

            <div className="pt-6 border-t border-stone-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
              <span>Analytical & Quantitative Rigor</span>
              <span className="text-stone-900 dark:text-white font-semibold">Secured DTU IT Seat</span>
            </div>
          </div>

          {/* DTU IT 1st Year Card */}
          <div className="lg:col-span-6 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] p-6 sm:p-8 flex flex-col justify-between transition-all backdrop-blur-xl group shadow-sm hover:shadow-xl hover:shadow-stone-900/5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-400">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <Badge variant="blue" size="sm">
                  Class of 2030
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-stone-900 dark:text-white font-sans group-hover:text-blue-700 dark:group-hover:text-blue-200 transition-colors">
                B.Tech in Information Technology @ DTU
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-3">
                Delhi Technological University (formerly DCE)
              </p>
              <p className="text-sm text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                Pursuing undergraduate studies in Information Technology at one of India's top engineering colleges. Diving into discrete mathematics, foundational computing, algorithms, and collaborative technical societies.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                🏛️ Top Tier University
              </span>
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                💻 IT Department
              </span>
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                📍 New Delhi Campus
              </span>
            </div>
          </div>

          {/* AI & ML Roadmap Card */}
          <div className="lg:col-span-6 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] p-6 sm:p-8 flex flex-col justify-between transition-all backdrop-blur-xl group shadow-sm hover:shadow-xl hover:shadow-stone-900/5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <Badge variant="lime" size="sm">
                  Active Focus
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-stone-900 dark:text-white font-sans group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors">
                Deep Learning & AI Exploration
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-3">
                Self-Paced Research & Prototyping
              </p>
              <p className="text-sm text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                Studying neural network architectures, matrix operations in linear algebra, gradient descent optimization, and using Python & C++ to implement fundamental machine learning algorithms from scratch.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                🧠 Neural Networks & DL
              </span>
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                ⚡ C++ / Python Core
              </span>
              <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 border border-stone-200 dark:border-white/[0.06]">
                📊 Math & Optimization
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

