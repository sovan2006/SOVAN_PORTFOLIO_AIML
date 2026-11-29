# Sovan Barik — Premium AI Developer Portfolio

> **"Midnight Intelligence"** — A signature digital portfolio and interactive experience presenting AI/ML engineering, deep learning computer vision, Retrieval-Augmented Generation (RAG) platforms, and scalable full-stack web architectures.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 🌟 Key Highlights & Features

- **Cinematic Visual Identity:** "Midnight Intelligence" aesthetic featuring a midnight `#080B18` canvas, electric blue and neon violet lighting, cyber cyan accents, and an illustrated developer brand mascot with an AI companion.
- **9 Verified Production-Grade Projects:**
  1. **AI Interview Platform:** Real-time conversational interview simulator with Whisper STT & LLM rubric evaluation.
  2. **RAG PDF Assistant:** Enterprise document intelligence with grounded vector retrieval and page-level source citations.
  3. **BharatTranslate-AI:** Multilingual translation and phonetic transliteration across 12+ Indic languages.
  4. **PPE Detection using YOLO:** Real-time 50+ FPS edge computer vision for industrial safety compliance.
  5. **Plant Disease Detection:** 38-class agricultural pathology classifier with Grad-CAM visual heatmaps.
  6. **Credit Card Fraud Detection:** Cost-sensitive ensemble anomaly detection pipeline for extreme class imbalance.
  7. **AI Text Summarizer:** Transformer-backed abstractive and extractive document summarization engine.
  8. **SONAR Rock vs Mine Classification:** Underwater acoustic signal classification using regularized neural networks.
  9. **Loan Approval Prediction:** Explainable automated credit underwriting pipeline with TreeSHAP analysis.
- **Interactive Architecture Deep Dive Modals:** Inspect problem statements, engineering solutions, pipeline flows, metrics, and source repositories for every project.
- **Interactive Developer CLI Emulator:** An in-browser terminal allowing visitors to execute commands (`help`, `whoami`, `skills`, `projects`, `contact`, `ai`, `matrix`).
- **Comprehensive Skills Matrix:** 40+ categorized technical competencies across AI/ML, Vision, GenAI/RAG, Full-Stack, Databases, and DevOps with instant search and filter.
- **Secure Contact System:** Next.js Route Handler with in-memory sliding-window rate limiting, honeypot spam protection, HTML sanitization, and server-side notification hooks.
- **Responsive & Accessible:** 100% mobile-friendly, WCAG 2.1 AA contrast compliance, keyboard navigability, and prefers-reduced-motion support.

---

## 🛠️ Technology Stack

| Layer | Technology | Rationale / Purpose |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | React Server Components, file-based routing, SEO optimization |
| **Library** | React 19 | Modern component architecture, server actions, optimistic UI |
| **Language** | TypeScript 5.7 | 100% strict type safety across components, datasets, and APIs |
| **Styling** | Tailwind CSS 3.4 | Custom design tokens, glassmorphism, responsive grid |
| **Motion** | Framer Motion 12 + CSS | Smooth micro-interactions, floating badges, reduced-motion fallbacks |
| **Icons** | Lucide React | High-contrast, lightweight SVG icons |
| **Testing** | Vitest 3.0 | Fast unit and integration test runner |
| **Deployment** | Vercel / Edge Ready | Zero-config edge deployment with global CDN |

---

## 📁 Repository Structure

```
├── public/
│   ├── images/
│   │   └── portfolio-hero.png       # Extracted brand mascot artwork
│   ├── favicon.ico
│   ├── robots.txt                   # Search engine crawl directives
│   ├── sitemap.xml                  # SEO sitemap
│   └── resume.pdf                   # Built-in resume download
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts         # Secure contact API route handler
│   │   ├── globals.css              # Glassmorphic utilities & theme variables
│   │   ├── layout.tsx               # Root layout, fonts, OpenGraph metadata
│   │   └── page.tsx                 # Master one-page portfolio experience
│   ├── components/
│   │   ├── layout/                  # Navbar & Footer
│   │   ├── hero/                    # HeroSection, Mascot HUD, FloatingBadges
│   │   ├── about/                   # AboutSection & Core Engineering Pillars
│   │   ├── skills/                  # SkillsSection with category filters & search
│   │   ├── projects/                # ProjectsSection, ProjectCard, ProjectModal
│   │   ├── terminal/                # InteractiveTerminal emulator
│   │   ├── experience/              # ExperienceSection timeline
│   │   ├── education/               # EducationSection & Certifications
│   │   └── contact/                 # ContactSection form & direct channels
│   ├── data/
│   │   ├── projectsData.ts          # Strongly typed project dataset
│   │   ├── skillsData.ts            # Strongly typed skill taxonomy
│   │   ├── experienceData.ts        # Career timeline dataset
│   │   └── certificationsData.ts    # Degrees & certifications
│   ├── lib/
│   │   └── utils.ts                 # Class merging & sanitization helpers
│   └── types/
│       └── portfolio.ts             # TypeScript interface definitions
├── docs/                            # Full architecture & engineering specifications
│   ├── project-requirements.md      # PRD & user personas
│   ├── design.md                    # UI/UX design system & tokens
│   ├── architecture.md              # Software architecture & ADRs
│   ├── database.md                  # Database design & Supabase blueprint
│   ├── api.md                       # API specifications
│   ├── agents.md                    # Engineering governance rules
│   ├── security.md                  # Threat assessment & mitigations
│   ├── mcp-integration.md           # Model Context Protocol blueprint
│   ├── testing-and-qa.md            # QA matrix & test cases
│   ├── debugging.md                 # Debugging playbook & RCA log
│   └── implementation.md            # Phased implementation log
├── tests/
│   └── portfolio.test.ts            # Automated Vitest test suite
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## 🚀 Quick Start & Local Development

### Prerequisites
- **Operating System:** macOS (Apple Silicon / Intel), Linux, or Windows (WSL2)
- **Node.js:** v18.18+ or v20+ (tested on Node v25.4.0)
- **Package Manager:** `npm` (v10+) or `pnpm`

### Installation Steps

1. **Clone or Navigate to the Repository:**
   ```bash
   cd /Users/sovanbarik/Desktop/SOVAN_PORTFOLIO_AIML
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional):**
   ```bash
   cp .env.example .env.local
   ```
   *(The portfolio functions out-of-the-box in local development with mock contact logging).*

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Execute Automated Tests:**
   ```bash
   npm run test
   ```

6. **Create a Production Build:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🔒 Security & Privacy

- **Zero Client-Side Secret Leakage:** No private keys or database passwords exist in frontend bundles.
- **Input Sanitization:** Contact form submissions strip all HTML tags and enforce length bounds.
- **Sliding-Window Rate Limiting:** In-memory IP tracking prevents form flooding.
- **Security Headers:** Recommended headers configured for XSS, frame-guard, and MIME-sniffing protection.

---

## 📬 Contact & Connect

- **Engineer:** Sovan Barik
- **Location:** Gurgaon, Haryana, India
- **Email:** [sovanbarik07@gmail.com](mailto:sovanbarik07@gmail.com)
- **Phone:** +91 96410 56162
- **GitHub:** [github.com/sovan2006](https://github.com/sovan2006)
- **LinkedIn:** [linkedin.com/in/sovan-barik-711bba326](https://linkedin.com/in/sovan-barik-711bba326)
- **Kaggle:** [kaggle.com/sovanbarik](https://kaggle.com/sovanbarik)
- **License:** MIT
