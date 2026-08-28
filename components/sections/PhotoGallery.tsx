"use client";

import React from "react";
import Image from "next/image";
import { Camera, MapPin, Sparkles, Trophy } from "lucide-react";
import { motion } from "motion/react";

interface PhotoItem {
  id: string;
  src: string;
  title: string;
  category: string;
  location?: string;
  aspect: string;
  span: string;
}

const GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: "palace-portrait",
    src: "/images/profile-palace.jpg",
    title: "Samyak Jain",
    category: "DTU IT '28 • Undergrad",
    location: "Palace Illumination",
    aspect: "aspect-[3/4]",
    span: "col-span-1 md:col-span-6 lg:col-span-4",
  },
  {
    id: "football-trophy",
    src: "/images/football-trophy.jpg",
    title: "State Football Championship",
    category: "SFA Winner Trophy & Gold Medal",
    location: "State Championships",
    aspect: "aspect-[3/4]",
    span: "col-span-1 md:col-span-6 lg:col-span-4",
  },
  {
    id: "mountains-samyak",
    src: "/images/mountains-samyak.jpg",
    title: "Himalayan Ridge",
    category: "High Altitude Summit",
    location: "Himalayas",
    aspect: "aspect-[3/4]",
    span: "col-span-1 md:col-span-6 lg:col-span-4",
  },
  {
    id: "beach-sunset",
    src: "/images/beach-sunset.jpg",
    title: "Ocean Shoreline",
    category: "Coastal Horizon",
    location: "Sunset Coast",
    aspect: "aspect-[16/9] md:aspect-[21/9]",
    span: "col-span-1 md:col-span-12",
  },
];

export const PhotoGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 border-t border-stone-200/80 dark:border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-900 border border-stone-300/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono mb-3">
              <Camera className="w-3.5 h-3.5 text-stone-600 dark:text-zinc-400" />
              <span>03 / MOMENTS & MEMORIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white font-sans tracking-tight">
              Life Beyond The Screen
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md font-sans leading-relaxed">
            Snapshots of athletic victories, engineering milestones, and outdoor journeys.
          </p>
        </div>

        {/* Bento Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`${photo.span} group relative rounded-2xl overflow-hidden border border-stone-200/90 dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.22] bg-stone-900 transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-stone-900/10`}
            >
              <div className={`relative w-full ${photo.aspect} overflow-hidden`}>
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                
                {/* Overlay Caption */}
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between">
                  <div>
                    <span className="text-[11px] font-sans font-medium text-zinc-400 tracking-wide uppercase">
                      {photo.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-white font-sans mt-0.5">
                      {photo.title}
                    </h3>
                  </div>

                  {photo.location && (
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/[0.1]">
                      <MapPin className="w-3 h-3 text-zinc-400" />
                      {photo.location}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
