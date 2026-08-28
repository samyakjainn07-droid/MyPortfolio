# Samyak Jain — Developer Portfolio

A production-grade, high-performance developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Motion**.

Designed around the **Editorial × Developer × Experimental** design philosophy with modular type-safe data separation, dynamic deep-dive case studies, and optimal Core Web Vitals.

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Start Production Server
```bash
npm run start
```

---

## 🛠️ Architecture & Data Layer

All portfolio content, projects, skills, and personal information are separated into structured TypeScript files under the `data/` directory for effortless customization:

| File | Purpose |
|---|---|
| [`data/personal.ts`](data/personal.ts) | Personal bio, role title, status pill, contact email, social links, and key stats |
| [`data/projects.ts`](data/projects.ts) | Project catalogs, metrics, tech stacks, live links, and comprehensive case studies |
| [`data/skills.ts`](data/skills.ts) | Categorized technical toolbox (Languages, Frontend, Backend, Databases, DevOps, Tools) |
| [`data/exploring.ts`](data/exploring.ts) | Emerging research areas, prototypes, and currently exploring technologies |
| [`data/achievements.ts`](data/achievements.ts) | Hackathons, cloud architecture certifications, and leadership awards |
| [`data/types.ts`](data/types.ts) | Strict TypeScript interfaces for all data structures |

---

## 📂 Project Architecture

```
PORTFOLIO/
├── app/
│   ├── globals.css                # Base stylesheet, custom scrollbars, glowing selection
│   ├── layout.tsx                 # Root layout with Geist & Geist Mono fonts and metadata
│   ├── page.tsx                   # Single-page portfolio assembly
│   ├── robots.ts                  # Dynamic robots.txt generation
│   ├── sitemap.ts                 # Dynamic sitemap.xml generation
│   └── projects/
│       └── [slug]/
│           └── page.tsx           # Dynamic case study page (SSG with generateStaticParams)
├── components/
│   ├── navigation/
│   │   ├── Navbar.tsx             # Sticky navbar with scrollspy and status indicators
│   │   └── MobileMenu.tsx         # Accessible slide-out mobile drawer
│   ├── sections/
│   │   ├── Hero.tsx               # Editorial headline, status pill, quick stats strip, CTAs
│   │   ├── SelectedWork.tsx       # Featured project section container
│   │   ├── About.tsx              # Narrative background, core values, quick info card
│   │   ├── Toolbox.tsx            # Categorized skills grid with proficiency badges
│   │   ├── Exploring.tsx          # Currently exploring research & prototypes
│   │   ├── Achievements.tsx       # Hackathon victories & certifications
│   │   ├── Contact.tsx            # Direct email copy widget, social links & message composer
│   │   └── Footer.tsx             # Monogram footer with copyright & links
│   ├── projects/
│   │   ├── ProjectCard.tsx        # Project card with metrics, badges, and case study CTA
│   │   ├── ProjectGrid.tsx        # Category-filtered responsive grid
│   │   └── ProjectDiagram.tsx     # Visual architecture and pipeline diagrams
│   └── ui/
│       ├── Badge.tsx              # Glow badges (cyan, emerald, violet, amber)
│       ├── Button.tsx             # Button & Link component with multiple variants
│       ├── GlassCard.tsx          # Backdrop blur card container with glow borders
│       ├── CustomCursor.tsx       # Smooth spring physics cursor enhancer
│       └── IconRenderer.tsx       # Dynamic Lucide icon mapper
├── data/
│   ├── types.ts                   # Type definitions
│   ├── personal.ts                # Personal information
│   ├── projects.ts                # Projects & case studies
│   ├── skills.ts                  # Categorized skills
│   ├── exploring.ts               # Currently exploring topics
│   └── achievements.ts            # Achievements & awards
├── lib/
│   └── utils.ts                   # Tailwind class merge helper (cn)
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind design system configuration
├── postcss.config.mjs             # PostCSS plugin setup
├── tsconfig.json                  # Strict TypeScript configuration
└── package.json                   # Dependencies and scripts
```

---

## 🎨 Key Features

1. **Next.js 15 App Router**: Fully static generation (`SSG`) for instant loading and sub-50ms navigation.
2. **Dynamic Project Case Studies**: Rich `/projects/[slug]` route detailing problem statements, solution architecture, technical highlights, challenge resolutions, before-vs-after benchmark metrics, and engineering takeaways.
3. **Motion for React**: Tasteful entrance reveals, interactive hover states, and spring-based custom cursor.
4. **Automated SEO**: Dynamic metadata, OpenGraph tags, `sitemap.xml`, and `robots.txt`.
5. **Zero External Media Dependencies**: Custom SVG and Canvas architecture diagrams with zero heavy external assets.
6. **100% Strict TypeScript**: Clean, maintainable, and type-safe across all data and component layers.

---

## 🚀 Deployment to Vercel

The portfolio is pre-configured for one-click deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub.
2. Import the repository into Vercel.
3. Next.js App Router settings will be auto-detected. Click **Deploy**.
