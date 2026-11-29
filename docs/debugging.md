# Debugging & Root-Cause Analysis Playbook
## Sovan Barik — Premium AI Developer Portfolio

---

## 1. Systematic Debugging Protocol

When an issue occurs during build or runtime:
1. **Reproduce:** Capture exact command, environment variables, and stack trace.
2. **Isolate:** Determine whether the defect is in data schema, React component lifecycle, Tailwind CSS class parsing, or serverless handler.
3. **Root Cause Analysis (RCA):** Explain *why* the defect happened rather than applying superficial patches.
4. **Fix & Verify:** Implement minimal safe modification and run deterministic test verification.

---

## 2. Resolved Incident Log

### Incident 001: Missing IntersectionObserver and Stale Dev Server Cache
- **Symptom:** When visiting `http://localhost:3000`, the server intermittently threw `500 Internal Server Error (Cannot find module './897.js')`, and upon page load, all sections below the Hero (`About`, `Skills`, `Projects`, `Journey`, `Contact`) remained invisible (`opacity: 0`).
- **Root Cause Analysis (RCA):**
  1. *Stale Next.js Webpack Chunk Cache:* An earlier `next dev` process was holding memory while `next build` regenerated chunk IDs, causing a 500 module resolution crash on port 3000.
  2. *Missing Scroll Observer:* The CSS imported from Figma used `.reveal { opacity: 0; transform: translateY(18px); }` and depended on a client-side `IntersectionObserver` to toggle `.visible`. Without the observer mounted in `page.tsx`, elements never transitioned to `opacity: 1`. Additionally, React conditional re-rendering during category filtering required an active observer dependency on the filter state.
  3. *Unconstrained Honeypot Input:* The hidden anti-spam field in the contact form inherited standard input borders and backgrounds due to CSS specificity, rendering an empty rectangle above the Name field.
- **Solution:**
  1. Terminated the stale server process, cleared `.next` cache, and verified clean rebuild.
  2. Implemented dual IntersectionObserver logic in [`src/app/page.tsx`](file:///Users/sovanbarik/Desktop/SOVAN_PORTFOLIO_AIML/src/app/page.tsx) with immediate viewport check and dynamic re-observation whenever category filters change.
  3. Styled the honeypot input with inline `display: none` and `aria-hidden: true`.
- **Verification:**
  1. Full-page headless Chrome screenshots confirmed all sections (Hero, About, Skills, Projects, Journey, CTA, Contact, Footer) render at 100% opacity with correct contrast.
  2. Next.js production build (`npm run build`) succeeded in 2.6s with zero errors.
  3. Automated test suite (`npx vitest run`) passed 5/5 tests.
