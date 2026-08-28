import React from "react";
import { Activity, Cpu, ShoppingBag, Network, Server, ArrowRight, ShieldCheck, Database, Layers } from "lucide-react";

interface ProjectDiagramProps {
  type: "pipeline" | "architecture" | "dashboard" | "mesh";
  accentColor: string;
}

export const ProjectDiagram: React.FC<ProjectDiagramProps> = ({ type, accentColor }) => {
  if (type === "pipeline") {
    return (
      <div className="relative w-full h-48 sm:h-56 bg-slate-950/80 rounded-xl border border-border-subtle p-4 flex flex-col justify-between overflow-hidden group-hover:border-cyan-500/30 transition-colors">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-border-subtle/50 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>telemetry_stream.bin</span>
          </div>
          <span className="text-cyan-400 text-[11px]">54.2k ops/s</span>
        </div>

        {/* Pipeline visual diagram */}
        <div className="grid grid-cols-3 gap-2 my-auto items-center text-center">
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800 flex flex-col items-center gap-1">
            <Server className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono text-slate-300">Go Ingest</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800 flex flex-col items-center gap-1">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-mono text-slate-300">Redis Stream</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800 flex flex-col items-center gap-1">
            <Database className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-mono text-slate-300">TimescaleDB</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-border-subtle/40">
          <span>Latency: P99 82ms</span>
          <span className="text-emerald-400 font-semibold">-68% footprint</span>
        </div>
      </div>
    );
  }

  if (type === "architecture") {
    return (
      <div className="relative w-full h-48 sm:h-56 bg-slate-950/80 rounded-xl border border-border-subtle p-4 flex flex-col justify-between overflow-hidden group-hover:border-violet-500/30 transition-colors">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-border-subtle/50 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            <span>ast_diff_analyzer.ts</span>
          </div>
          <span className="text-violet-400 text-[11px]">precision: 94.2%</span>
        </div>

        <div className="flex items-center justify-around my-auto text-center gap-2">
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800 flex flex-col items-center gap-1">
            <Cpu className="w-4 h-4 text-violet-400" />
            <span className="text-[10px] font-mono text-slate-300">AST Parser</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800 flex flex-col items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono text-slate-300">LLM Guard</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-border-subtle/40">
          <span>Token Pruning: -65%</span>
          <span className="text-violet-400 font-semibold">Streaming SSE</span>
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className="relative w-full h-48 sm:h-56 bg-slate-950/80 rounded-xl border border-border-subtle p-4 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/30 transition-colors">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-border-subtle/50 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>edge_commerce_core.js</span>
          </div>
          <span className="text-emerald-400 text-[11px]">100/100 Lighthouse</span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-auto">
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">Edge TTFB</div>
            <div className="text-lg font-mono font-bold text-emerald-400">32ms</div>
          </div>
          <div className="p-2.5 rounded-lg bg-surface/90 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">Sync Pipeline</div>
            <div className="text-sm font-mono font-semibold text-slate-200">Zustand + SSR</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-border-subtle/40">
          <span>Cart Drop: -35%</span>
          <span className="text-emerald-400 font-semibold">Optimistic Rollback</span>
        </div>
      </div>
    );
  }

  // Mesh fallback
  return (
    <div className="relative w-full h-48 sm:h-56 bg-slate-950/80 rounded-xl border border-border-subtle p-4 flex flex-col justify-between overflow-hidden group-hover:border-indigo-500/30 transition-colors">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-border-subtle/50 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400" />
          <span>mesh_proxy.go</span>
        </div>
        <span className="text-indigo-400 text-[11px]">250k conn pool</span>
      </div>

      <div className="flex items-center justify-around my-auto text-center">
        <div className="p-2 rounded-lg bg-surface border border-slate-800 flex flex-col items-center">
          <Network className="w-4 h-4 text-indigo-400" />
          <span className="text-[10px] font-mono text-slate-300">mTLS Engine</span>
        </div>
        <div className="p-2 rounded-lg bg-surface border border-slate-800 flex flex-col items-center">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span className="text-[10px] font-mono text-slate-300">OTel Tracing</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-border-subtle/40">
        <span>Latency: &lt; 1.2ms</span>
        <span className="text-indigo-400 font-semibold">Zero-Copy Buffer</span>
      </div>
    </div>
  );
};
