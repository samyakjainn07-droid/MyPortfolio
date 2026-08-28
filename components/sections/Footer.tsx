import React from "react";
import { personalData } from "@/data/personal";
import { Github, Linkedin, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/80 dark:border-white/[0.08] bg-[#F4EFE6] dark:bg-zinc-950 py-12 text-stone-600 dark:text-zinc-400 font-sans text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 text-stone-700 dark:text-zinc-300">
          <div className="w-5 h-5 rounded-full bg-stone-900 dark:bg-zinc-800 border border-stone-300 dark:border-white/[0.1] flex items-center justify-center text-[10px] font-bold text-white">
            SJ
          </div>
          <span className="font-semibold text-stone-900 dark:text-white">{personalData.name}</span>
          <span className="text-stone-400 dark:text-zinc-600">•</span>
          <span className="text-stone-600 dark:text-zinc-500">DTU IT '30</span>
          <span className="text-stone-400 dark:text-zinc-600">•</span>
          <span className="text-stone-600 dark:text-zinc-500">© {currentYear}</span>
        </div>

        <div className="flex items-center gap-1 text-stone-500 dark:text-zinc-500 text-xs">
          <span>Crafted with minimalism • Next.js &amp; Tailwind CSS</span>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/samyak-jain-723bb1424?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalData.contactEmail}`}
            className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  );
};
