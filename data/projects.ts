import { Project } from "./types";

export const projectsData: Project[] = [
  {
    id: "cloudscale-metrics",
    slug: "cloudscale-metrics",
    title: "CloudScale Metrics",
    tagline: "Distributed real-time observability & telemetry platform",
    description: "A high-throughput telemetry engine capable of ingesting 50k+ metric events/sec, aggregating time-series data with sub-100ms query latency, and rendering live interactive dashboards.",
    year: 2024,
    featured: true,
    category: "Systems & AI",
    technologies: ["Go", "TypeScript", "React", "Next.js", "TimescaleDB", "Redis", "Docker", "WebSockets"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo/cloudscale",
    metrics: [
      { label: "Ingestion Throughput", value: "50k req/s" },
      { label: "P99 Query Latency", value: "< 85ms" },
      { label: "Storage Reduction", value: "68%" },
    ],
    highlights: [
      "Architected real-time WebSocket multiplexing stream for dynamic telemetry feeds.",
      "Reduced time-series storage footprint by 68% using custom downsampling algorithms.",
      "Integrated customizable alert triggers with Webhook and Slack dispatchers.",
    ],
    accentColor: "#06b6d4",
    iconName: "Activity",
    diagramType: "pipeline",
    caseStudy: {
      overview: "CloudScale Metrics was built to address large-scale observability bottlenecks where traditional monitoring systems struggled with ingestion spikes and slow aggregations. The objective was to design a sub-second telemetry engine with zero data loss during traffic bursts.",
      contextAndProblem: "Traditional monitoring stacks incur massive cloud bills and high latency when aggregating billions of time-series points across distributed services. The challenge was building an ingestion pipeline that handles 50,000+ metrics per second with minimal CPU utilization, while offering instant drill-down analytics for developer teams.",
      solutionArchitecture: [
        "High-performance Go ingestion worker pool consuming buffered UDP/TCP metric datagrams.",
        "Redis stream buffer layer preventing backpressure and decoupling ingestion from disk persistence.",
        "TimescaleDB hypertable partitioning with automatic 7-day rollup policies and chunk compression.",
        "Next.js and WebSockets dashboard utilizing HTML5 Canvas rendering for jitter-free 60fps graph updates.",
      ],
      technicalHighlights: [
        "Implemented lock-free ring buffers in Go to handle high-frequency concurrent metric streams without garbage collection pauses.",
        "Engineered continuous aggregate rollups in TimescaleDB, collapsing 1-second raw metrics into 1-minute and 1-hour intervals dynamically.",
        "Built custom client-side binary deserialization over WebSockets to reduce payload size by 75% compared to JSON.",
      ],
      keyChallengesAndSolutions: [
        {
          challenge: "Memory spikes under uncoordinated traffic bursts (>100k events/sec).",
          solution: "Introduced token-bucket rate limiters at the edge and adaptive batching in the Redis pipeline.",
        },
        {
          challenge: "Canvas re-render lag when displaying 10,000+ data points simultaneously.",
          solution: "Implemented the Douglas-Peucker line simplification algorithm on Web Workers before Canvas draw calls.",
        },
      ],
      benchmarkResults: [
        {
          metric: "Event Ingestion Capacity",
          before: "8,000 req/s",
          after: "54,200 req/s",
          improvement: "+577%",
        },
        {
          metric: "P99 Dashboard Query Latency",
          before: "640ms",
          after: "82ms",
          improvement: "-87%",
        },
        {
          metric: "TimescaleDB Storage Footprint",
          before: "120 GB / day",
          after: "38 GB / day",
          improvement: "-68%",
        },
      ],
      lessonsLearned: [
        "Memory allocation patterns in Go can dramatically influence P99 latency in high-throughput network daemons.",
        "Offloading geometry simplification to Web Workers ensures the main thread stays 100% responsive during intensive visual updates.",
        "Designing idempotency into metric collection avoids duplicated telemetry during transient network partitions.",
      ],
    },
  },
  {
    id: "devflow-ai",
    slug: "devflow-ai",
    title: "DevFlow AI Assistant",
    tagline: "Intelligent developer workflow assistant & automated code reviewer",
    description: "An automated developer assistant that analyzes pull requests, flags anti-patterns and performance regressions, generates semantic summaries, and offers contextual refactoring suggestions.",
    year: 2024,
    featured: true,
    category: "Full Stack",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Tailwind CSS", "Prisma"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo/devflow",
    metrics: [
      { label: "PR Review Cycle", value: "-60%" },
      { label: "AST Parse Speed", value: "< 120ms" },
      { label: "Code Accuracy", value: "94.2%" },
    ],
    highlights: [
      "Engineered AST diff parser in TypeScript to extract affected scopes before prompting.",
      "Built resilient streaming UI with markdown and syntax-highlighted diff rendering.",
      "Implemented role-based workspace permissions with OAuth2 & Supabase Auth.",
    ],
    accentColor: "#8b5cf6",
    iconName: "Cpu",
    diagramType: "architecture",
    caseStudy: {
      overview: "DevFlow AI was designed to eliminate manual bottlenecks in continuous integration and code review pipelines. It parses git diffs, extracts abstract syntax trees (AST), and delivers highly accurate, context-aware architectural feedback right inside pull request threads.",
      contextAndProblem: "Engineering teams spend hundreds of hours weekly performing repetitive code review checks (style conventions, security regressions, missing error handling, and potential race conditions). Standard AI reviews often hallucinate or fail due to exceeding token contexts on large PRs.",
      solutionArchitecture: [
        "GitHub Webhook listener that intercepts PR open and synchronize events in real-time.",
        "TypeScript AST diff extractor that isolates modified functional scopes and resolves dependency import graphs.",
        "FastAPI Python backend orchestrating parallel LLM evaluations with custom system prompt guards.",
        "Interactive Next.js workspace for team leads to review AI suggestions, track false positives, and configure rules.",
      ],
      technicalHighlights: [
        "Implemented smart context pruning that slices relevant interface definitions and caller signatures rather than full files, reducing LLM token consumption by 65%.",
        "Utilized Server-Sent Events (SSE) for streaming syntax-highlighted markdown code suggestions with zero UI stutter.",
        "Created an automated evaluation harness with over 500 open-source PR benchmark tests to measure precision and recall.",
      ],
      keyChallengesAndSolutions: [
        {
          challenge: "Handling large mono-repo PRs with 100+ changed files without timing out webhooks.",
          solution: "Designed an asynchronous Celery task queue with Redis broker and priority scoring based on changed lines.",
        },
        {
          challenge: "Preventing false-positive style warnings from annoying senior engineers.",
          solution: "Implemented confidence score thresholds and allowed repository-level AST filter configuration.",
        },
      ],
      benchmarkResults: [
        {
          metric: "Average PR Turnaround Time",
          before: "18.5 hours",
          after: "7.4 hours",
          improvement: "-60%",
        },
        {
          metric: "Token Efficiency per Review",
          before: "45k tokens",
          after: "15.8k tokens",
          improvement: "-65%",
        },
        {
          metric: "Developer Acceptance Rate",
          before: "42%",
          after: "88.6%",
          improvement: "+110%",
        },
      ],
      lessonsLearned: [
        "Syntactic pre-filtering via ASTs is vastly more reliable and cost-effective than relying purely on LLM comprehension.",
        "Streaming responses with optimistic state updates create a superior user experience compared to polling loaders.",
      ],
    },
  },
  {
    id: "nextgen-commerce",
    slug: "nextgen-commerce",
    title: "NextGen Headless Engine",
    tagline: "High-concurrency e-commerce storefront with sub-50ms TTFB",
    description: "A lightning-fast e-commerce experience featuring edge caching, optimistic client-side cart synchronization, instant search indexing, and resilient checkout flows.",
    year: 2023,
    featured: true,
    category: "Frontend",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Redis", "Stripe API", "Zustand"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo/nextgen-commerce",
    metrics: [
      { label: "Lighthouse Score", value: "100/100" },
      { label: "Cart Drop-off", value: "-35%" },
      { label: "Edge TTFB", value: "32ms" },
    ],
    highlights: [
      "Implemented optimistic UI updates with rollback state management using Zustand.",
      "Achieved sub-50ms TTFB via Edge caching headers and stale-while-revalidate patterns.",
      "Integrated Stripe webhook reconciliation with idempotency key protection.",
    ],
    accentColor: "#10b981",
    iconName: "ShoppingBag",
    diagramType: "dashboard",
    caseStudy: {
      overview: "NextGen Headless Engine was architected to push the limits of modern frontend performance, e-commerce conversion rates, and global Edge distribution.",
      contextAndProblem: "Traditional monolithic e-commerce platforms suffer from bloated JavaScript bundles, slow database lookups on product detail pages (PDP), and sluggish checkout transitions that hurt conversion.",
      solutionArchitecture: [
        "Next.js App Router with Incremental Static Regeneration (ISR) and Edge Middleware routing.",
        "Distributed Redis cache layer running near edge nodes for instant catalog and inventory queries.",
        "Optimistic cart state management with Zustand and local storage fallback for offline persistence.",
        "Stripe checkout integration with idempotent webhook processing and automated inventory reservations.",
      ],
      technicalHighlights: [
        "Achieved 100/100 across all four Lighthouse categories (Performance, Accessibility, Best Practices, SEO).",
        "Implemented responsive image pipelines with AVIF/WebP formats, layout shift prevention, and blur placeholders.",
        "Built instant client-side full-text search index with fuzzy typo tolerance and zero network roundtrips for top 5,000 SKUs.",
      ],
      keyChallengesAndSolutions: [
        {
          challenge: "Inventory race conditions during flash sales.",
          solution: "Employed Redis distributed locks with atomic Lua scripts for instant reservation validation.",
        },
        {
          challenge: "Flash of incorrect cart state when user navigates across tabs.",
          solution: "Implemented BroadcastChannel API sync to harmonize cart state across all active browser instances in real-time.",
        },
      ],
      benchmarkResults: [
        {
          metric: "Time to First Byte (TTFB)",
          before: "240ms",
          after: "32ms",
          improvement: "-86%",
        },
        {
          metric: "Lighthouse Performance",
          before: "64",
          after: "100",
          improvement: "+56%",
        },
        {
          metric: "Checkout Completion Rate",
          before: "62.4%",
          after: "84.2%",
          improvement: "+35%",
        },
      ],
      lessonsLearned: [
        "Fine-grained caching at the edge paired with optimistic UI drastically enhances perceived performance.",
        "Multi-tab synchronization using modern browser APIs creates a frictionless checkout experience.",
      ],
    },
  },
  {
    id: "nexus-mesh",
    slug: "nexus-mesh",
    title: "Nexus Service Mesh & Gateway",
    tagline: "Ultra-low latency microservice routing & security layer",
    description: "A lightweight cloud-native API gateway and service mesh providing automated mTLS encryption, dynamic rate limiting, circuit breaking, and distributed tracing.",
    year: 2023,
    featured: false,
    category: "Cloud & DevOps",
    technologies: ["Go", "Docker", "Kubernetes", "gRPC", "Prometheus", "OpenTelemetry", "Redis"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo/nexus-mesh",
    metrics: [
      { label: "Proxy Latency", value: "< 1.2ms" },
      { label: "Concurrent Conns", value: "250k+" },
      { label: "Memory Footprint", value: "32MB" },
    ],
    highlights: [
      "Built high-concurrency reverse proxy engine using Go goroutine pools and zero-copy buffers.",
      "Embedded automated OpenTelemetry distributed span injection across all gRPC and HTTP hops.",
      "Created dynamic hot-reload configuration engine without dropping active client connections.",
    ],
    accentColor: "#6366f1",
    iconName: "Network",
    diagramType: "mesh",
    caseStudy: {
      overview: "Nexus Mesh was designed as a lightweight, developer-friendly alternative to complex enterprise service meshes, reducing resource overhead while offering first-class security and telemetry.",
      contextAndProblem: "Existing service mesh solutions often introduce high CPU and memory overhead (hundreds of megabytes per sidecar) and steep learning curves. Nexus Mesh solves this with a tiny memory footprint and automated configuration.",
      solutionArchitecture: [
        "Go proxy core utilizing epoll/kqueue network poller for millions of concurrent TCP streams.",
        "Automated mutual TLS (mTLS) certificate rotation using ephemeral cryptographic keys.",
        "Prometheus metric exporter and OpenTelemetry trace propagator for end-to-end distributed observability.",
        "Dynamic configuration reload mechanism using Raft consensus across mesh control plane instances.",
      ],
      technicalHighlights: [
        "Achieved sub-1.5ms P99 proxy overhead under 100,000 concurrent keep-alive connections.",
        "Engineered adaptive circuit breaking with token bucket leaky-bucket algorithms.",
        "Implemented eBPF socket filters for zero-overhead kernel-level packet inspection.",
      ],
      keyChallengesAndSolutions: [
        {
          challenge: "Reloading routing rules dynamically without dropping active in-flight streams.",
          solution: "Designed atomic pointer swapping for routing tables with graceful connection draining.",
        },
      ],
      benchmarkResults: [
        {
          metric: "Proxy Overhead (P99)",
          before: "12.4ms",
          after: "1.2ms",
          improvement: "-90%",
        },
        {
          metric: "Sidecar Memory Usage",
          before: "240MB",
          after: "32MB",
          improvement: "-86%",
        },
      ],
      lessonsLearned: [
        "Zero-allocation serialization buffers are vital for maintaining microsecond-level proxy latencies.",
      ],
    },
  },
];
