# Testing & Quality Assurance Plan
## Sovan Barik — Premium AI Developer Portfolio

---

## 1. Test Strategy Matrix

| Test Layer | Framework | Coverage Target |
|---|---|---|
| **Data Integrity & Schemas** | Vitest | 100% of projects, skills, and timeline datasets |
| **API Route Handlers** | Vitest / Node fetch | POST `/api/contact` validation, sanitization, rate limiting |
| **Component Rendering** | React Testing / Vitest | Navbar, Hero, ProjectCard, Terminal commands |
| **Type Checking** | `tsc --noEmit` | Zero TypeScript compiler errors |
| **Production Build** | `next build` | Zero build warnings or bundle errors |

---

## 2. Test Cases Specification

- `TC-001`: Projects dataset contains required fields (id, title, description, category, tags, links, architecture).
- `TC-002`: Skills dataset categories match design taxonomy (AI/ML, Vision, NLP, Full-Stack, Databases, DevOps).
- `TC-003`: Contact API rejects payloads missing email or with invalid email format.
- `TC-004`: Contact API rejects spam honeypot payloads.
## 3. Automated Test Execution Evidence

```
 RUN  v3.2.7 /Users/sovanbarik/Desktop/SOVAN_PORTFOLIO_AIML

 ✓ tests/portfolio.test.ts (5 tests) 3ms
   ✓ Sovan Barik Portfolio Data Integrity > TC-001: should contain all 9 verified candidate projects
   ✓ Sovan Barik Portfolio Data Integrity > TC-002: each project should have all required architectural fields
   ✓ Sovan Barik Portfolio Data Integrity > TC-003: skills data should cover all 6 distinct engineering domains
   ✓ Sovan Barik Portfolio Data Integrity > TC-004: experience and education items should have valid structures
   ✓ Sovan Barik Portfolio Data Integrity > TC-005: sanitizeInput utility should strip HTML tags and trim whitespace

 Test Files  1 passed (1)
      Tests  5 passed (5)
   Duration  465ms

Production Next.js Build:
 ✓ Compiled successfully in 1637ms
 ✓ Linting and checking validity of types
 ✓ Generating static pages (5/5)
   Route (app)                                 Size  First Load JS
   ┌ ○ /                                    32.7 kB         135 kB
   ├ ○ /_not-found                            993 B         104 kB
   └ ƒ /api/contact                           120 B         103 kB
```

VERDICT: PASS

