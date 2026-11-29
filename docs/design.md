# UI/UX Design System Specification
## Sovan Barik — "Silver Tech" & "Midnight Intelligence" Visual System

- **Visual Concept:** Developer Mascot in Silver Tech Hoodie with AI Robot Companion
- **Aesthetic Core:** Silver Tech luminous foundation (`#F8FAFC` base, `#0B1220` typography, `#3B82F6` electric blue, `#38BDF8` cyber cyan, `#8B5CF6` neon violet) transitioning into a high-contrast dark intelligence command center for technical capabilities and system architecture.

---

## 1. Color Palette & Design Tokens

```
+------------------+---------+----------------------------------------------+
| Token Name       | Hex     | Role & Application                           |
+------------------+---------+----------------------------------------------+
| Silver Base      | #F8FAFC | Site shell background & page canvas          |
| Dark Canvas      | #0B1220 | Primary typography & high-contrast panels    |
| Surface 1        | #FFFFFF | Card containers & elevated surfaces          |
| Surface 2        | #F1F5F9 | Inset backgrounds, secondary containers      |
| Midnight Base    | #080B18 | Interactive skills matrix & command console  |
| Electric Blue    | #3B82F6 | Primary action buttons, active tab indicators|
| Cyber Cyan       | #38BDF8 | Status indicators, focus rings, highlights   |
| Neon Violet      | #8B5CF6 | Gradient headings & secondary accents        |
| Muted Slate      | #64748B | Secondary copy, metadata, timestamps         |
| Subtle Border    | rgba(100, 116, 139, .22) | Grid dividers, frame borders|
+------------------+---------+----------------------------------------------+
```

---

## 2. Typography & Hierarchy

- **Display & Section Headings:** `'Space Grotesk', sans-serif`
  - Hero Display: `clamp(48px, 4.55vw, 66px)`, line-height `1.01`, letter spacing `-0.055em`
  - Section Headings (`h2`): `Space Grotesk`, tracked tight with subtitle spans
  - Brand Mark: `Space Grotesk` with gradient indicator `<span>S</span>SOVAN<span className="brand-dot">.</span>`
- **Body & Secondary Copy:** `'Inter', sans-serif`
- **Code & Terminal Elements:** `ui-monospace, monospace`


---

## 3. Component Design Specifications

### 3.1 Glassmorphic Cards
```css
background: rgba(18, 25, 51, 0.65);
backdrop-filter: blur(12px);
border: 1px solid rgba(30, 41, 75, 0.8);
border-radius: 1rem;
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
```

### 3.2 Mascot Artwork & Character Presentation
- The hero illustration `portfolio-hero.png` is placed inside an interactive HUD frame with a radial ambient back-glow in `electric-blue` and `neon-violet`.
- The character represents Sovan's digital brand mascot (developer with AI companion bot) working in a futuristic command center.
- Floating tech badges (PyTorch, Next.js, LLM, Vision) flank the mascot with gentle floating motion (`float-slow`).

### 3.3 Motion & Accessibility Rules
- All animations use Framer Motion transitions with duration `0.3s - 0.6s` and easing `[0.25, 0.1, 0.25, 1.0]`.
- Strictly honors `@media (prefers-reduced-motion: reduce)`.
- Interactive elements provide visible keyboard focus rings (`focus-visible:ring-2 focus-visible:ring-cyber-cyan`).
