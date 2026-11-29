# AI Agents & Engineering Governance
## Sovan Barik — Premium AI Developer Portfolio

This document establishes the responsibilities, quality gates, and handoff protocols across specialized engineering roles for building and maintaining the portfolio.

---

## 1. Role Matrix & Handoff Checklist

| Agent Role | Primary Responsibilities | Quality Verification Gates |
|---|---|---|
| **Product Analyst** | Define user personas, feature boundaries, MoSCoW scoping | Clear PRD, verified candidate project list |
| **UI/UX Designer** | Establish design tokens, typography, mascot HUD, contrast | WCAG 2.1 AA compliant colors, 8pt spatial grid |
| **Frontend Engineer** | Implement Next.js components, responsive layout, motion | Strict TypeScript, zero hydration errors |
| **Security Engineer** | Threat modeling, XSS prevention, rate limiting, CSP headers | Zero client secret leakage, input sanitization |
| **QA Engineer** | Unit tests, component tests, responsive smoke tests | Vitest pass suite, zero broken links |
| **DevOps Engineer** | Build optimization, bundle analysis, Vercel readiness | Successful `npm run build`, clean production artifact |

---

## 2. Shared Development Invariants (Gravitas Runtime)

1. **Ground before mutating:** Read target files and existing dependencies before writing changes.
2. **Deterministic evidence:** Do not assume a command succeeded; verify the terminal exit code and logs.
3. **Never invent claims:** Verified personal identity, verified candidate project scope, and accurate metrics only.
4. **Resilience & Graceful Degradation:** Accessible fallback for reduced-motion and non-JS clients.
