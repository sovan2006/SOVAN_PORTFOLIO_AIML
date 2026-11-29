# Project Requirements Document (PRD)
## Sovan Barik — Premium AI Developer Portfolio

- **Document Version:** 1.0.0
- **Author:** Product & Architecture Lead
- **Target Audience:** Recruiters, Engineering Managers, Tech Founders, Collaborators, AI Researchers
- **Status:** Approved / In Implementation

---

## 1. Executive Summary & Project Vision

### 1.1 Objective
Design and engineer an elite, high-performance personal portfolio website for **Sovan Barik**, an **AI/ML Engineer & Full-Stack Developer**. The portfolio must depart from generic web templates and establish a signature digital identity defined as **"Midnight Intelligence"**: deep midnight canvas, electric blue and neon violet lighting, cyber cyan accents, sophisticated glassmorphism, and an illustrated developer brand mascot with an AI companion.

### 1.2 Core Value Proposition
- **Showcase AI/ML Engineering Rigor:** Production-grade machine learning pipelines, deep learning computer vision, modern LLM/RAG systems, and data analytics.
- **Demonstrate Full-Stack Mastery:** End-to-end web architecture, type-safe Next.js App Router, reactive UI, and serverless infrastructure.
- **Engage Visitors via Interactive Storytelling:** Interactive project deep-dives, simulated AI developer terminal, and responsive UI components.

---

## 2. Target Personas & User Journeys

| Persona | Primary Goal | Critical Path on Website |
|---|---|---|
| **Tech Recruiter / Talent Partner** | Assess skills, experience, verified credentials, download resume in < 30 seconds | Hero -> Quick Stats -> Skills -> Experience -> Download Resume |
| **Engineering Director / AI Lead** | Evaluate architecture, real-world project impact, code quality, and engineering depth | Projects Showcase -> Project Deep Dive Modal -> Architecture & Stack -> GitHub |
| **Founder / Client** | Assess problem-solving ability, reliability, and initiate contact for contract/full-time role | Hero -> Featured Case Studies -> Interactive Terminal -> Contact Form |

---

## 3. Scope & Requirement Classification (MoSCoW)

### 3.1 Must Have (P0 — MVP)
- **REQ-001:** Cinematic Hero section featuring verified headline (*"AI/ML Engineer & Full-Stack Developer"*), signature character artwork mascot, quick action CTAs, and live availability badge.
- **REQ-002:** Comprehensive Project Showcase featuring 9 verified candidate projects with category filtering (All, Generative AI & LLMs, Computer Vision, Machine Learning, Full-Stack).
- **REQ-003:** Interactive Project Deep Dive Modals providing Problem Statement, Technical Architecture, Key Capabilities, and Verified Links (GitHub/Demo).
- **REQ-004:** Categorized Skills Matrix covering AI/ML, Vision, NLP/RAG, Full-Stack, Databases, and DevOps/Cloud with interactive search/filter.
- **REQ-005:** Professional Experience Timeline detailing engineering accomplishments and methodologies.
- **REQ-006:** Education & Certifications showcase with verified credentials.
- **REQ-007:** Interactive Terminal / Developer CLI emulator allowing visitors to query commands (`help`, `skills`, `projects`, `contact`, `whoami`, `clear`).
- **REQ-008:** Contact System with client-side validation, rate limiting, and spam protection.
- **REQ-009:** Seamless Resume Viewer & Download module.
- **REQ-010:** 100% Mobile responsiveness, dark mode aesthetic, WCAG 2.1 AA accessibility, and reduced-motion compliance.

### 3.2 Should Have (P1)
- **REQ-011:** Ambient floating HUD badges and particle effects with zero layout shift.
- **REQ-012:** Audio/visual feedback toggles and copy-to-clipboard conveniences for contact details.
- **REQ-013:** Next.js Route Handler for `/api/contact` with server-side validation and sanitization.

### 3.3 Could Have (P2)
- **REQ-014:** Private admin dashboard for updating projects or viewing submitted inquiries.
- **REQ-015:** Markdown-powered technical blog.

### 3.4 Won't Have (P3 — Deliberately Excluded)
- Public visitor account creation / authentication (unnecessary attack surface for a personal portfolio).
- Heavy 3D WebGL scenes that slow down mobile devices or drain battery (replaced with optimized high-resolution visual concept art).
- Unverified metrics or fabricated job titles.

---

## 4. Non-Functional Requirements (NFR)

1. **Performance:** Google Lighthouse score >= 90 across Performance, Accessibility, Best Practices, and SEO.
2. **First Contentful Paint (FCP):** < 1.2s on desktop, < 2.0s on 4G mobile.
3. **Type Safety:** 100% strict TypeScript with zero `any` bypasses in core logic.
4. **Security:** Zero client-side API secret leakage; strict Content Security Policy headers; input sanitization against XSS.
5. **SEO & Metadata:** Rich OpenGraph preview tags, Twitter Card tags, `sitemap.xml`, and `robots.txt`.
