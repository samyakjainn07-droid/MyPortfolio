"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowUpRight, Github, Mail, Linkedin } from "lucide-react";
import { personalData } from "@/data/personal";

// Inline Button component
const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

// BlurText animation component
interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const segments = useMemo(() => {
    return animateBy === "words" ? text.split(" ") : text.split("");
  }, [text, animateBy]);

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.5s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

export default function PortfolioHero() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Light beige default
    document.documentElement.classList.remove("dark");
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const menuItems = [
    { label: "ACCOMPLISHMENTS", href: "#achievements", highlight: true },
    { label: "SKILLS & AI", href: "#skills" },
    { label: "GALLERY", href: "#gallery" },
    { label: "ABOUT", href: "#about" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <div 
      className="min-h-screen text-foreground transition-colors relative flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: isDark ? "hsl(240 10% 4%)" : "#FAF7F2",
        color: isDark ? "#FAFAFA" : "#1C1917",
      }}
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 backdrop-blur-sm bg-transparent">
        <nav className="flex items-center justify-between max-w-screen-2xl mx-auto">
          {/* Menu Button */}
          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              className="p-2.5 transition-colors duration-300 z-50 text-stone-600 hover:text-stone-950 dark:text-neutral-400 dark:hover:text-white rounded-full bg-stone-200/60 dark:bg-neutral-900/60 backdrop-blur-md border border-stone-300/60 dark:border-neutral-800"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 transition-colors duration-300" strokeWidth={2} />
              ) : (
                <Menu className="w-6 h-6 transition-colors duration-300" strokeWidth={2} />
              )}
            </button>

            {isMenuOpen && (
              <div
                ref={menuRef}
                className="absolute top-full left-0 w-[240px] md:w-[280px] shadow-2xl mt-3 ml-2 p-5 rounded-2xl z-[100] border border-stone-200/80 dark:border-neutral-800 backdrop-blur-xl animate-fade-in"
                style={{
                  backgroundColor: isDark ? "hsl(240 10% 6%)" : "rgba(255, 255, 255, 0.95)",
                }}
              >
                <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-neutral-500 mb-3 px-2">
                  Navigation
                </div>
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block text-base md:text-lg font-bold tracking-tight py-2 px-2.5 rounded-lg cursor-pointer transition-colors duration-200"
                    style={{
                      color: item.highlight ? "#059669" : isDark ? "#FAFAFA" : "#1C1917",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#059669";
                      e.currentTarget.style.backgroundColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = item.highlight ? "#059669" : (isDark ? "#FAFAFA" : "#1C1917");
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Connect & Theme Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-neutral-800 text-stone-800 dark:text-neutral-200 hover:bg-stone-300 dark:hover:bg-neutral-700 transition-colors border border-stone-300/60 dark:border-neutral-700"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className="relative w-14 h-7 rounded-full hover:opacity-90 transition-opacity border border-stone-300/80 dark:border-neutral-700"
              style={{ backgroundColor: isDark ? "hsl(240 10% 12%)" : "#E7E2D8" }}
              aria-label="Toggle theme"
            >
              <div
                className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full transition-transform duration-300 shadow-sm flex items-center justify-center text-[10px]"
                style={{
                  backgroundColor: isDark ? "#FAFAFA" : "#1C1917",
                  transform: isDark ? "translateX(1.75rem)" : "translateX(0)",
                }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative min-h-screen flex flex-col justify-center items-center px-4">
        {/* Centered Main Name with Round Cutout Avatar */}
        <div className="relative text-center w-full max-w-6xl mx-auto my-auto flex flex-col items-center justify-center">
          <div>
            <BlurText
              text="SAMYAK"
              delay={80}
              animateBy="letters"
              direction="top"
              className="font-bold text-[85px] sm:text-[130px] md:text-[170px] lg:text-[210px] leading-[0.8] tracking-tighter uppercase justify-center whitespace-nowrap"
              style={{ 
                color: isDark ? "#EDEDED" : "#1C1917", 
                fontFamily: "var(--font-geist-sans), 'Fira Code', sans-serif" 
              }}
            />
          </div>
          <div>
            <BlurText
              text="JAIN"
              delay={80}
              animateBy="letters"
              direction="top"
              className="font-bold text-[85px] sm:text-[130px] md:text-[170px] lg:text-[210px] leading-[0.8] tracking-tighter uppercase justify-center whitespace-nowrap"
              style={{ 
                color: isDark ? "#A3A3A3" : "#78716C", 
                fontFamily: "var(--font-geist-sans), 'Fira Code', sans-serif" 
              }}
            />
          </div>

          {/* Aesthetic Round Profile Picture in Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden shadow-2xl border-4 sm:border-[6px] border-[#FAF7F2] dark:border-neutral-900 ring-2 sm:ring-4 ring-stone-300/70 dark:ring-white/15 transition-transform duration-500 hover:scale-105 cursor-pointer bg-stone-300">
              <Image
                src="/images/profile-palace.jpg"
                alt="Samyak Jain Profile"
                width={350}
                height={350}
                priority
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <a
          href="#achievements"
          className="pb-8 transition-transform hover:translate-y-1 duration-300 text-stone-400 hover:text-stone-900 dark:hover:text-white"
          aria-label="Scroll to achievements"
        >
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </main>
    </div>
  );
}
