import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: "cyan" | "violet" | "emerald" | "amber" | "none";
  interactive?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  glow = "none",
  interactive = false,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-zinc-900/60 border border-stone-200/90 dark:border-white/[0.08] p-6 transition-all duration-300 shadow-sm shadow-stone-900/5",
        interactive && "hover:-translate-y-1 hover:border-stone-400 dark:hover:border-white/[0.18] hover:bg-white/90 dark:hover:bg-zinc-900/80 cursor-pointer hover:shadow-xl hover:shadow-stone-900/10 dark:hover:shadow-black/50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

