"use client";

import React from "react";
import Image from "next/image";
import { personalData } from "@/data/personal";
import { Button } from "@/components/ui/Button";
import { ArrowDown, ArrowUpRight, Github, Award, Trophy, GraduationCap, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Subtle top ambient light */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-white/[0.04] via-zinc-800/[0.02] to-transparent blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Text & Bio Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-white/[0.08] backdrop-blur-md shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-sans text-zinc-300 font-medium">
                {personalData.statusBadge.text}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white font-sans leading-[1.1]">
                Hey, I'm <span className="text-zinc-100 underline decoration-zinc-700 decoration-wavy underline-offset-8">Samyak Jain</span>.
              </h1>
              <p className="text-lg sm:text-xl font-medium text-zinc-300 font-sans leading-snug">
                B.Tech in Information Technology @ Delhi Technological University (DTU).
              </p>
            </motion.div>

            {/* Introduction paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
              className="text-base text-zinc-400 font-sans leading-relaxed max-w-xl"
            >
              Cracked <span className="text-zinc-200 font-medium">JEE Mains & Advanced</span>, competed as a <span className="text-zinc-200 font-medium">State Football Champion</span>, and currently honing my craft in <span className="text-zinc-200 font-medium">C++</span>, <span className="text-zinc-200 font-medium">Python</span>, with a strong passion to master <span className="text-zinc-200 font-medium">AI & Deep Learning</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Button
                href="#achievements"
                variant="primary"
                size="md"
                iconRight={<ArrowDown className="w-4 h-4" />}
              >
                View Accomplishments
              </Button>

              <Button
                href="https://github.com"
                external
                variant="secondary"
                size="md"
                icon={<Github className="w-4 h-4" />}
                iconRight={<ArrowUpRight className="w-3.5 h-3.5 opacity-60" />}
              >
                GitHub Profile
              </Button>

              <Button
                href="#contact"
                variant="outline"
                size="md"
              >
                Get In Touch
              </Button>
            </motion.div>
          </div>

          {/* Right: Featured Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Subtle back card glow */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-zinc-700/20 to-zinc-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-70" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.12] bg-zinc-900/80 shadow-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="/images/profile-palace.jpg"
                    alt="Samyak Jain"
                    fill
                    priority
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                </div>

                {/* Overlay details */}
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-semibold text-white font-sans">
                        Samyak Jain
                      </h2>
                      <p className="text-xs text-zinc-300">
                        DTU Class of 2028 • B.Tech IT
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/[0.1] text-[11px] font-sans text-zinc-300">
                      📍 New Delhi
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-white/[0.08]"
        >
          <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
            <div className="flex items-center gap-2 text-zinc-400 mb-1">
              <GraduationCap className="w-4 h-4 text-white" />
              <span className="text-xs font-sans">Education</span>
            </div>
            <div className="text-lg font-bold text-white">DTU '28</div>
            <div className="text-xs text-zinc-500">1st Year B.Tech IT</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
            <div className="flex items-center gap-2 text-zinc-400 mb-1">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-sans">Entrance Exams</span>
            </div>
            <div className="text-lg font-bold text-white">JEE Mains & Adv</div>
            <div className="text-xs text-zinc-500">Cracked Both Exams</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
            <div className="flex items-center gap-2 text-zinc-400 mb-1">
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-sans">Athletics</span>
            </div>
            <div className="text-lg font-bold text-white">State Football</div>
            <div className="text-xs text-zinc-500">Tournament Champion</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
            <div className="flex items-center gap-2 text-zinc-400 mb-1">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-sans">Focus Stack</span>
            </div>
            <div className="text-lg font-bold text-white">C++, Python & AI</div>
            <div className="text-xs text-zinc-500">Algorithms & ML/DL</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

