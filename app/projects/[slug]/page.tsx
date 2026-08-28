import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { personalData } from "@/data/personal";
import { ProjectDiagram } from "@/components/projects/ProjectDiagram";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  BarChart3,
  Layers,
  Cpu,
  Terminal,
} from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study | ${personalData.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];
  const prevProject =
    projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const { caseStudy } = project;

  return (
    <main className="min-h-screen bg-background text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Top sticky navigation bar */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-border-subtle py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500 hidden sm:inline">
              Case Study //
            </span>
            <span className="text-xs font-mono text-cyan-400 font-semibold">
              {project.slug}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Header Hero */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="cyan" size="md">
              {project.category}
            </Badge>
            <span className="text-xs font-mono text-slate-400 bg-surface-muted px-3 py-1 rounded-full border border-border-subtle">
              Year {project.year}
            </span>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Production Architecture
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-sans text-white tracking-tight leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl font-mono text-cyan-300/90 leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                external
                variant="cyan"
                size="md"
                iconRight={<ExternalLink className="w-4 h-4" />}
              >
                Live Application
              </Button>
            )}
            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                external
                variant="outline"
                size="md"
                icon={<Github className="w-4 h-4" />}
              >
                Source Code
              </Button>
            )}
          </div>
        </section>

        {/* Key Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-surface/80 border border-border-subtle shadow-xl backdrop-blur-xl">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:border-r last:border-r-0 border-border-subtle/50 sm:pr-4"
              >
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {metric.label}
                </span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400 mt-1">
                  {metric.value}
                </span>
              </div>
            ))}
          </section>
        )}

        {/* Visual Diagram Callout */}
        <section className="space-y-4">
          <h2 className="text-lg font-mono font-semibold text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Interactive Architecture Map</span>
          </h2>
          <ProjectDiagram
            type={project.diagramType}
            accentColor={project.accentColor}
          />
        </section>

        {/* Executive Overview */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <span>01. Executive Overview</span>
          </h2>
          <p className="text-base text-slate-300 leading-relaxed font-sans">
            {caseStudy.overview}
          </p>
        </section>

        {/* Problem & Context */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            <span>02. The Problem & Context</span>
          </h2>
          <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-slate-300 leading-relaxed font-sans">
            {caseStudy.contextAndProblem}
          </div>
        </section>

        {/* Architecture & Solution */}
        <section className="space-y-6 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <span>03. Solution Architecture</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caseStudy.solutionArchitecture.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-surface/70 border border-border-subtle flex items-start gap-3.5"
              >
                <div className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Implementation Highlights */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>04. Key Engineering Highlights</span>
          </h2>
          <ul className="space-y-3">
            {caseStudy.technicalHighlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-surface-muted/60 border border-border-subtle text-slate-300 text-sm leading-relaxed"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2 shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Challenges & Solutions */}
        <section className="space-y-6 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-violet-400" />
            <span>05. Challenges & How They Were Solved</span>
          </h2>
          <div className="space-y-4">
            {caseStudy.keyChallengesAndSolutions.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface/70 border border-border-subtle space-y-3"
              >
                <div className="flex items-start gap-2 text-rose-300 font-mono text-sm font-semibold">
                  <span className="text-rose-400">// Challenge:</span>
                  <span>{item.challenge}</span>
                </div>
                <div className="flex items-start gap-2 text-emerald-300 font-mono text-sm pl-4 border-l-2 border-emerald-500/40">
                  <span className="text-emerald-400">// Solution:</span>
                  <span className="text-slate-300 font-sans">{item.solution}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benchmark Results Table */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            <span>06. Benchmark Results & Impact</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-surface/70">
            <table className="w-full text-left text-sm font-mono">
              <thead className="bg-surface-muted/90 text-xs text-slate-400 border-b border-border-subtle">
                <tr>
                  <th className="py-3 px-4 font-semibold">Metric</th>
                  <th className="py-3 px-4 font-semibold">Baseline</th>
                  <th className="py-3 px-4 font-semibold">Optimized</th>
                  <th className="py-3 px-4 font-semibold text-emerald-400">
                    Improvement
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/60 text-slate-300">
                {caseStudy.benchmarkResults.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-hover/30 transition-colors">
                    <td className="py-3.5 px-4 text-white font-medium">
                      {row.metric}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {row.before || "N/A"}
                    </td>
                    <td className="py-3.5 px-4 text-cyan-300 font-semibold">
                      {row.after}
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold">
                      {row.improvement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Takeaways */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
            07. Key Engineering Lessons
          </h2>
          <div className="p-6 rounded-2xl bg-surface-muted border border-border-subtle space-y-3">
            {caseStudy.lessonsLearned.map((lesson, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-cyan-400 font-mono text-sm font-bold">
                  &gt;
                </span>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {lesson}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack used */}
        <section className="space-y-4 border-t border-border-subtle/60 pt-8">
          <h2 className="text-sm font-mono text-slate-400 uppercase tracking-wider">
            Technologies & Tools Employed
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1.5 rounded-lg bg-surface border border-slate-800 text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next / Previous Project Footer Navigation */}
        <section className="border-t border-border-subtle pt-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col items-start p-4 rounded-xl border border-border-subtle hover:border-slate-700 bg-surface/40 w-full sm:w-1/2 transition-all"
          >
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              Previous Project
            </span>
            <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors mt-1">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end p-4 rounded-xl border border-border-subtle hover:border-slate-700 bg-surface/40 w-full sm:w-1/2 transition-all"
          >
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
              Next Project
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors mt-1">
              {nextProject.title}
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
