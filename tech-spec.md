# Tech Spec — Wild Country Taxidermy

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3 | UI framework |
| react-dom | ^18.3 | DOM renderer |
| gsap | ^3.12 | Animation engine + ScrollTrigger + SplitText |
| @studio-freight/lenis | ^1.1 | Smooth scroll (optional, subtle) |

> GSAP plugins used: **ScrollTrigger** (pin/scrub), **SplitText** (hero headline word stagger).

No shadcn/ui components needed — this is a fully custom single-page site with its own design system. All UI is bespoke CSS.

---

## Component Inventory

### Layout (persistent)

| Component | Source | Notes |
|-----------|--------|-------|
| Navigation | Custom | Sticky dark bar, scroll-reactive border/shadow, hamburger overlay |
| MobileCtaPill | Custom | Fixed bottom call button, mobile-only |

### Sections

| Section | Pinned | Notes |
|---------|--------|-------|
| HeroSection | Yes | 3-phase scroll sequence |
| TrustStripSection | No | Stat band |
| GallerySection | No | Featured row + filter + masonry + lightbox |
| AboutSection | No | Framed photo + inset portrait |
| ServicesSection | No | 6-card grid |
| ProcessSection | No | 3-step with connecting line |
| FieldDressingSection | Yes | 3-phase scroll sequence |
| ContactSection | No | Split layout, form + map |
| FooterSection | No | Dark 3-column footer |
| EndStateSection | Yes | 3-phase lockup finale |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| SectionDivider | Custom (CSS diamond rule) | Between most sections |
| GrainOverlay | Custom (CSS pseudo-element SVG noise) | Global (body::before) |
| GalleryCard | Custom | Gallery featured row + masonry |
| LightboxModal | Custom | GallerySection |
| ServiceCard | Custom | ServicesSection |
| ProcessStep | Custom | ProcessSection |

### Hooks

| Hook | Purpose |
|------|---------|
| useScrollReveal | IntersectionObserver-based staggered child reveal for flowing sections |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Hero entrance (gradient slide, content stagger) | GSAP + ScrollTrigger | Pinned timeline, scrub 0.6 | Medium |
| Hero settle (ambient bg scale drift) | GSAP + ScrollTrigger | Subtle scale keyframes in same timeline | Low |
| Hero exit (content fade, strip slide) | GSAP + ScrollTrigger | Same pinned timeline, late fade | Medium |
| Nav scroll border/shadow | GSAP ScrollTrigger | ScrollTrigger on nav with toggleClass or direct style | Low |
| Trust strip column stagger | useScrollReveal (IO) | Stagger children via delay | Low |
| Gallery featured row entrance | useScrollReveal (IO) | Stagger 3 cards | Low |
| Gallery card hover (scale + overlay slide) | CSS transitions | Pure CSS on :hover states | Low |
| Gallery masonry parallax (subtle) | GSAP ScrollTrigger | Per-card translateY scrubbed | Low |
| Lightbox open/close | GSAP | Opacity fade + scale | Low |
| About image + portrait entrance | useScrollReveal (IO) | Image slideX, portrait scale | Low |
| Services card hover (color shifts) | CSS transitions | Pure CSS border/color transitions | Low |
| Process connecting line draw | GSAP ScrollTrigger | scaleX 0→1 with origin left | Low |
| Process step stagger | useScrollReveal (IO) | Left-to-right stagger | Low |
| Field dressing pinned sequence | GSAP + ScrollTrigger | Pinned 3-phase, similar to hero | Medium |
| Contact form field stagger | useScrollReveal (IO) | Stagger children | Low |
| End state pinned sequence | GSAP + ScrollTrigger | Pinned 3-phase with lockup scale | Medium |
| Mobile menu overlay | CSS transition | Height/opacity toggle | Low |

---

## State & Logic Plan

### Gallery Filtering (React state, no URL)

- `activeFilter` string state maps to category tabs.
- Filter changes animate masonry layout via CSS transitions (opacity fade + slight translateY).
- No routing — this is a single-page site.

### Lightbox (React state + imperative focus)

- `lightboxOpen` boolean + `activeImage` object.
- Focus trap: on open, shift focus to close button; on close, return focus to triggering card.
- Escape key and click-outside handlers registered on mount.

### Contact Form (React state)

- Field values in React state, validation on blur + submit.
- Three states: idle / submitting (button disabled + spinner) / success (replace form with message).

### Mobile Navigation (React state)

- `mobileMenuOpen` boolean toggles full-screen overlay.
- Body scroll lock when open.

---

## Other Key Decisions

### No shadcn/ui
This site is entirely custom-styled with a bespoke heritage palette and zero standard UI patterns (no dialogs, tables, dropdowns). All components are hand-built.

### Image Strategy
- Hero + featured row: eager loaded (`loading="eager"`)
- Gallery masonry: `loading="lazy"` on every card
- All images: explicit `aspect-ratio` CSS before load to prevent CLS
- Images hotlinked from wildcountry307.com (client's own CDN)

### Font Loading
- Google Fonts via `<link>` with `preconnect`
- `font-display: swap` on all faces
- Fonts: Playfair Display (hero only), Oswald (headings), Lora (body), DM Mono (labels)

### Scroll Architecture
- Lenis smooth scroll is optional; if used, keep it subtle (lerp ~0.1)
- GSAP ScrollTrigger handles all pinned sections and per-element scroll animations
- Flowing sections use a custom `useScrollReveal` hook (IntersectionObserver) to avoid overusing ScrollTrigger for simple fade-ins

### Accessibility
- Skip link visible on focus
- All interactive elements: visible focus ring (`outline: 2px solid var(--color-green)`)
- Gallery filters: `aria-pressed` state
- Lightbox: `role="dialog"`, `aria-modal="true"`, focus trap, Escape closes
- Form labels: visible `<label>` connected to `<input>`
- Reduced motion: disable transforms, keep opacity-only
