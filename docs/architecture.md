# Software Architecture Document (SAD)
## Sovan Barik — Premium AI Developer Portfolio

- **Architecture Style:** Jamstack / Next.js Hybrid (Static Generation + Selective Edge/Serverless Route Handlers)
- **Deployment Target:** Vercel / Cloudflare Pages / Node.js
- **State Strategy:** Client-side reactive local state + static content-driven data architecture

---

## 1. System Overview & Context

```mermaid
graph TD
    Client[Web Browser / Mobile Client] -->|HTTPS| CDN[Vercel Global Edge Network]
    CDN -->|Static Pre-rendered Pages| NextPages[Next.js App Router Static Engine]
    NextPages -->|Hydrates| ReactUI[React 19 Interactive Islands]
    
    subgraph Frontend Islands
        ReactUI --> HeroIsland[Hero + Mascot HUD]
        ReactUI --> TerminalIsland[Simulated AI Terminal Engine]
        ReactUI --> ProjectIsland[Filtered Projects & Modal Deep Dive]
        ReactUI --> SkillsIsland[Searchable Skills Matrix]
        ReactUI --> ContactIsland[Contact Form Client Validation]
    end
    
    ContactIsland -->|POST /api/contact| APIHandler[Next.js Route Handler]
    APIHandler -->|Server-side Sanitization| SecurityValidator[Security & Spam Filter]
    SecurityValidator -->|Email Dispatch / Log| MailService[Resend API / SMTP Hook]
```

---

## 2. Directory Layout & Module Responsibilities

```
/Users/sovanbarik/Desktop/SOVAN_PORTFOLIO_AIML/
├── public/
│   ├── images/
│   │   ├── portfolio-hero.png       # Extracted visual mascot artwork
│   │   └── projects/                # Project preview graphics
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, fonts, meta tags
│   │   ├── page.tsx                 # Master one-page portfolio experience
│   │   ├── globals.css              # Tailwind layer & animations
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts         # Contact endpoint with rate limiting & sanitization
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx           # Glassmorphic header with active anchor tracking
│   │   │   └── Footer.tsx           # System status, quick links, back-to-top
│   │   ├── hero/
│   │   │   ├── HeroSection.tsx      # Headline, Mascot HUD, CTAs, Quick Stats
│   │   │   └── FloatingBadge.tsx    # Ambient tech badges
│   │   ├── about/
│   │   │   └── AboutSection.tsx     # Narrative, core pillars, engineering philosophy
│   │   ├── skills/
│   │   │   └── SkillsSection.tsx    # Categorized skill chips with search & level tags
│   │   ├── projects/
│   │   │   ├── ProjectsSection.tsx  # Filterable grid
│   │   │   ├── ProjectCard.tsx      # Card with tech badges, preview, actions
│   │   │   └── ProjectModal.tsx     # Deep dive modal with architecture breakdown
│   │   ├── terminal/
│   │   │   └── InteractiveTerminal.tsx # Simulated interactive CLI console
│   │   ├── experience/
│   │   │   └── ExperienceSection.tsx# Timeline of milestones & roles
│   │   ├── education/
│   │   │   └── EducationSection.tsx # Degrees & verified certifications
│   │   ├── contact/
│   │   │   └── ContactSection.tsx   # Validated contact form + direct links
│   │   └── ui/
│   │       └── Modal.tsx            # Accessible dialog primitive
│   ├── data/
│   │   ├── projectsData.ts          # Strongly typed project portfolio data
│   │   ├── skillsData.ts            # Strongly typed skills categorization
│   │   ├── experienceData.ts        # Career timeline data
│   │   └── certificationsData.ts    # Certifications and credentials
│   ├── types/
│   │   └── portfolio.ts             # Centralized TypeScript interfaces
│   └── lib/
│       └── utils.ts                 # Class merging & formatting helpers
├── docs/                            # Comprehensive documentation suite
├── tests/                           # Vitest automated test suite
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## 3. Architectural Decision Records (ADRs)

### ADR-001: Static Data Layer vs. Remote Database for MVP
- **Decision:** Use strongly-typed static TypeScript data structures (`src/data/*.ts`) for projects, skills, experience, and certifications.
- **Rationale:** A personal developer portfolio updates during releases, not via high-frequency user writes. Static data delivers zero-latency rendering, eliminates database cold-starts, removes external hosting costs, and provides complete type safety at build time. The architecture cleanly abstracts data into dedicated modules, allowing seamless migration to Supabase PostgreSQL whenever dynamic admin editing is requested.

### ADR-002: Next.js 15 App Router & React 19
- **Decision:** Use Next.js App Router with Server Components for layout structure and selective `"use client"` directives for interactive islands.
- **Rationale:** Maximum SEO, instant HTML streaming, minimal client bundle footprint, and modern React 19 compiler optimizations.
