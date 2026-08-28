import { ExploringTopic } from "./types";

export const exploringData: ExploringTopic[] = [
  {
    id: "exp-1",
    title: "Autonomous AI Agent Workflows & MCP",
    status: "Building",
    description: "Architecting multi-agent tool execution loops using Model Context Protocol (MCP) and structured AST code analysis.",
    tags: ["AI Agents", "MCP", "TypeScript", "LLM Evals"],
    iconName: "Bot",
    accentColor: "#8b5cf6",
  },
  {
    id: "exp-2",
    title: "WebAssembly (Wasm) & Rust on the Edge",
    status: "Prototyping",
    description: "Compiling CPU-intensive image compression and data serialization kernels to WebAssembly for sub-10ms edge compute.",
    tags: ["Rust", "Wasm", "Edge Workers", "Performance"],
    iconName: "Cpu",
    accentColor: "#06b6d4",
  },
  {
    id: "exp-3",
    title: "eBPF & Kernel-Level Observability",
    status: "Deep Dive",
    description: "Exploring Linux kernel socket tracing and non-invasive network packet inspection for zero-overhead microservice telemetry.",
    tags: ["eBPF", "Linux Kernel", "Go", "Distributed Tracing"],
    iconName: "Activity",
    accentColor: "#10b981",
  },
  {
    id: "exp-4",
    title: "CRDTs & Local-First Collaborative State",
    status: "Researching",
    description: "Studying Conflict-Free Replicated Data Types (Yjs, Automerge) for offline-first, peer-to-peer real-time document synchronization.",
    tags: ["CRDTs", "Local-First", "WebSockets", "Distributed State"],
    iconName: "Network",
    accentColor: "#f59e0b",
  },
];
