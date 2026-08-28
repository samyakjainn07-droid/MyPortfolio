"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { MobileMenu } from "./MobileMenu";
import { Github, ArrowUpRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Accomplishments", href: "#achievements" },
  { label: "Skills & AI", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scrollspy
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-zinc-950/80 backdrop-blur-xl border-b border-white/[0.08] py-3.5 shadow-xl shadow-black/40"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo / Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-zinc-100 font-sans text-sm font-semibold tracking-tight"
          >
            <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/[0.12] flex items-center justify-center text-xs font-bold text-white group-hover:border-white/[0.3] group-hover:bg-zinc-700 transition-all">
              SJ
            </div>
            <div className="flex flex-col">
              <span className="leading-none text-zinc-200 group-hover:text-white transition-colors font-medium">
                {personalData.name}
              </span>
              <span className="text-[11px] text-zinc-500 font-normal">
                DTU '28 • IT Undergrad
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-900/80 border border-white/[0.08] rounded-full px-3 py-1.5 backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3.5 py-1 text-xs font-sans rounded-full transition-all duration-200",
                    isActive
                      ? "text-white bg-zinc-800 border border-white/[0.12] shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-white/[0.08] rounded-full transition-all"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-1.5 text-xs font-sans font-medium text-zinc-950 bg-white hover:bg-zinc-200 px-4 py-2 rounded-full transition-all shadow-md shadow-white/10 active:scale-95"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-white/[0.08] rounded-xl focus:outline-none"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={NAV_ITEMS}
      />
    </>
  );
};

