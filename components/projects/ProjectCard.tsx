import React from "react";
import Link from "next/link";
import { Project } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { ProjectDiagram } from "./ProjectDiagram";
import { Github, ExternalLink, ArrowRight, Activity, Cpu, ShoppingBag, Network } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
}) => {
  return (
    <div className="group relative rounded-2xl bg-surface/60 border border-border-subtle hover:border-slate-700/80 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl shadow-xl hover:shadow-2xl">
      {/* Top Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              {project.category}
            </Badge>
            <span className="text-xs font-mono text-slate-500">
              {project.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title}`}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title and Tagline */}
        <Link href={`/projects/${project.slug}`} className="block group/link">
          <h3 className="text-xl sm:text-2xl font-bold font-sans text-white group-hover/link:text-cyan-400 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-1 transition-all" />
          </h3>
        </Link>
        <p className="text-sm font-medium text-slate-400 mt-1 mb-4 font-mono">
          {project.tagline}
        </p>

        {/* Architecture / Diagram Visual */}
        <div className="my-5">
          <ProjectDiagram
            type={project.diagramType}
            accentColor={project.accentColor}
          />
        </div>

        <p className="text-sm text-slate-300 leading-relaxed font-sans mb-6">
          {project.description}
        </p>

        {/* Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2 p-3.5 rounded-xl bg-surface-muted/80 border border-border-subtle/60 mb-6">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-xs text-slate-400 font-sans">
                  {metric.label}
                </span>
                <span className="text-sm sm:text-base font-bold font-mono text-cyan-400">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Tech tags & Case study link */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-750"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="text-[11px] font-mono px-2 py-1 text-slate-500">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-hover/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-mono font-medium border border-border-subtle transition-all duration-200 shadow-md group-hover:border-slate-600"
        >
          <span>View Deep-Dive Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
