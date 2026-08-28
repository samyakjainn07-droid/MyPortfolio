import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "zinc" | "emerald" | "blue" | "amber" | "lime" | "cyan" | "violet" | "outline" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  size = "sm",
  className,
}) => {
  const variantStyles: Record<string, string> = {
    default: "bg-stone-200/80 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200 border-stone-300/80 dark:border-white/[0.08]",
    zinc: "bg-stone-100 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 border-stone-200 dark:border-zinc-700/60",
    emerald: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20",
    blue: "bg-sky-50 dark:bg-blue-500/10 text-sky-800 dark:text-blue-300 border-sky-200 dark:border-blue-500/20",
    amber: "bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/20",
    lime: "bg-lime-50 dark:bg-lime-500/10 text-lime-800 dark:text-lime-300 border-lime-200 dark:border-lime-500/20",
    cyan: "bg-stone-200 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200 border-stone-300 dark:border-white/[0.1]",
    violet: "bg-purple-50 dark:bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-500/20",
    outline: "bg-transparent text-stone-600 dark:text-zinc-400 border-stone-300 dark:border-white/[0.08] hover:border-stone-400",
    subtle: "bg-stone-100 dark:bg-zinc-900/50 text-stone-600 dark:text-zinc-400 border-transparent",
  };

  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5 rounded-full font-sans font-medium",
    md: "text-sm px-3.5 py-1 rounded-full font-sans font-medium",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border transition-all duration-200",
        variantStyles[variant] || variantStyles.default,
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
};

