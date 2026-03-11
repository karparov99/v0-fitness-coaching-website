# CrossFit by Daniel - Implementation Kickstart

## Project Overview

Premium fitness coaching landing page for Daniel Cross, an online personal trainer based in Sofia, Bulgaria. The site showcases coaching programs, client transformations, and drives conversions through strategically placed CTAs.

---

## Design Tokens

### Color Palette (Dark Theme)

```css
/* globals.css - CSS Variables */

--background: 220 14% 10%;           /* #16181d - Charcoal dark */
--foreground: 60 9% 94%;             /* #f2f1ed - Off-white */

--card: 220 14% 13%;                 /* #1d2027 - Elevated surface */
--card-foreground: 60 9% 94%;        /* #f2f1ed */

--popover: 220 14% 13%;
--popover-foreground: 60 9% 94%;

--primary: 75 85% 55%;               /* #c1f526 - Electric lime accent */
--primary-foreground: 220 14% 10%;   /* Dark text on lime */

--secondary: 220 14% 18%;            /* #282d36 - Muted surface */
--secondary-foreground: 60 9% 85%;

--muted: 220 14% 20%;                /* #323843 */
--muted-foreground: 60 9% 60%;       /* #a3a198 - Muted text */

--accent: 75 85% 55%;                /* Electric lime */
--accent-foreground: 220 14% 10%;

--destructive: 0 84% 60%;
--destructive-foreground: 60 9% 94%;

--border: 220 14% 20%;               /* Subtle borders */
--input: 220 14% 20%;
--ring: 75 85% 55%;                  /* Lime focus ring */

--radius: 0.75rem;

/* Glass Effect Variables */
--glass-bg: rgba(29, 32, 39, 0.7);
--glass-border: rgba(255, 255, 255, 0.08);
--glass-blur: 12px;
```

### Typography

- **Font Family**: Geist Sans (primary), Geist Mono (code/numbers)
- **Headings**: Bold (700), tracking tight
- **Body**: Regular (400), leading relaxed
- **Scale**: 
  - Hero: 4xl-6xl
  - Section titles: 3xl-4xl
  - Card titles: xl-2xl
  - Body: base-lg

### Spacing System

- Section padding: py-20 lg:py-28
- Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Card padding: p-6 lg:p-8
- Component gaps: gap-4, gap-6, gap-8

---

## Component Architecture

### File Structure

```
app/
├── layout.tsx              # Root layout with fonts, metadata
├── page.tsx                # Main landing page (imports sections)
├── contact/
│   └── page.tsx            # Contact Daniel page
└── globals.css             # Design tokens + glass utilities

components/
├── layout/
│   ├── navbar.tsx          # Sticky nav + mobile menu (~200 lines)
│   └── footer.tsx          # 4-column footer (~150 lines)
├── sections/
│   ├── hero.tsx            # Split hero + trust indicators (~180 lines)
│   ├── social-proof.tsx    # Stats + testimonials (~200 lines)
│   ├── programs.tsx        # Program cards grid (~250 lines)
│   ├── how-it-works.tsx    # 4-step process (~150 lines)
│   ├── transformations.tsx # Before/after grid (~200 lines)
│   ├── trainer.tsx         # About Daniel split (~150 lines)
│   ├── faq.tsx             # Accordion FAQ (~120 lines)
│   └── cta-section.tsx     # Final CTA block (~80 lines)
├── ui/
│   ├── glass-card.tsx      # Reusable glass card (~50 lines)
│   ├── program-card.tsx    # Program card component (~100 lines)
│   ├── testimonial-card.tsx# Testimonial with stars (~80 lines)
│   ├── transformation-card.tsx # Before/after card (~100 lines)
│   ├── section-header.tsx  # Reusable h2 + subtitle (~40 lines)
│   ├── cta-button.tsx      # Primary CTA with variants (~60 lines)
│   ├── start-training-modal.tsx # CTA modal (~150 lines)
│   └── back-to-top.tsx     # Smooth scroll button (~60 lines)
└── animations/
    └── motion-wrapper.tsx  # Reusable scroll animations (~80 lines)
```

### Component Guidelines

- Max ~600 lines per file
- Extract repeated patterns into reusable components
- Use TypeScript interfaces for all props
- Implement forwardRef where needed for animations

---

## CTA Placement Strategy

**Minimum 3 CTAs throughout the page:**

1. **Hero Section** - Primary "Start Your Program" button (opens modal)
2. **Programs Section** - Each program card has "Get Started" button (opens modal)
3. **After Transformations** - Mid-page CTA banner (opens modal)
4. **Final CTA Section** - "Get Your Program" before footer (opens modal)
5. **Mobile Sticky CTA** - Fixed bottom button on mobile (opens modal)

---

## Animation Strategy

### Framer Motion Patterns

```tsx
// Fade up on scroll
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

// Stagger children
const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } }
}

// Card hover
const cardHover = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2 } }
}

// Navbar blur on scroll
useScrollPosition for background blur intensity
```

### Animation Placement

- Hero: Fade in on load (no scroll trigger)
- All sections: Fade up when entering viewport
- Cards: Hover scale + shadow enhancement
- Buttons: Scale + glow on hover
- Stats: Counter animation on scroll
- Mobile menu: Slide down + fade

---

## Responsive Breakpoints

| Breakpoint | Layout Changes |
|------------|----------------|
| Mobile (<640px) | Single column, stacked, sticky CTA visible |
| Tablet (640-1024px) | 2-column grids, adjusted spacing |
| Desktop (>1024px) | Full split layouts, all features visible |

### Mobile-Specific

- Burger menu with slide-down animation
- Sticky "Start Training" button (fixed bottom)
- Touch-friendly tap targets (min 44px)
- Reduced animation complexity

---

## SEO Strategy

### Metadata (layout.tsx)

```tsx
export const metadata: Metadata = {
  title: "CrossFit by Daniel | Online Fitness Coaching & Training Programs",
  description: "Transform your body with certified personal trainer Daniel Cross. Structured training programs for fat loss, muscle building, and sustainable fitness results. 300+ clients coached.",
  keywords: ["online fitness coach", "personal trainer", "fat loss program", "muscle building", "fitness coaching Sofia"],
  authors: [{ name: "Daniel Cross" }],
  openGraph: {
    title: "CrossFit by Daniel | Online Fitness Coaching",
    description: "Build strength, lose fat, stay consistent with structured training programs.",
    type: "website",
    locale: "en_US",
    siteName: "CrossFit by Daniel"
  },
  twitter: {
    card: "summary_large_image",
    title: "CrossFit by Daniel",
    description: "Online fitness coaching and structured training programs."
  },
  robots: "index, follow"
}

export const viewport: Viewport = {
  themeColor: "#16181d",
  width: "device-width",
  initialScale: 1
}
```

### Semantic HTML

- `<header>` for navbar
- `<main>` for content
- `<section>` with descriptive aria-labels
- `<footer>` for footer
- Proper heading hierarchy (h1 > h2 > h3)
- Alt text on all images

---

## Image Generation Plan

### Required Images (GenerateImage tool)

1. **hero-trainer.jpg** - Athletic male trainer, confident pose, gym environment
2. **trainer-portrait.jpg** - Professional headshot/portrait of trainer
3. **transformation-1-before.jpg** - Male client before photo
4. **transformation-1-after.jpg** - Same male client after transformation
5. **transformation-2-before.jpg** - Female client before photo
6. **transformation-2-after.jpg** - Same female client after transformation
7. **transformation-3-before.jpg** - Male client before photo
8. **transformation-3-after.jpg** - Same male client after transformation

---

## Implementation Order

### Phase 1: Foundation
1. Update `globals.css` with design tokens + glass utilities
2. Update `layout.tsx` with Geist fonts + metadata
3. Create `glass-card.tsx` and `motion-wrapper.tsx` base components

### Phase 2: Layout Components
4. Build `navbar.tsx` with mobile menu
5. Build `footer.tsx`
6. Create `back-to-top.tsx`

### Phase 3: Section Components
7. Build `hero.tsx` + trust indicators
8. Build `social-proof.tsx` + testimonials
9. Build `programs.tsx` + program cards
10. Build `how-it-works.tsx`
11. Build `transformations.tsx`
12. Build `trainer.tsx`
13. Build `faq.tsx`
14. Build `cta-section.tsx`

### Phase 4: Modal & Polish
15. Create `start-training-modal.tsx`
16. Wire up all CTAs to modal
17. Add mobile sticky CTA

### Phase 5: Pages & Images
18. Assemble `page.tsx` with all sections
19. Create `contact/page.tsx`
20. Generate placeholder images

---

## Dependencies

```json
{
  "framer-motion": "^11.x",
  "lucide-react": "existing",
  "@radix-ui/react-accordion": "existing (shadcn)",
  "@radix-ui/react-dialog": "existing (shadcn)"
}
```

---

## Notes

- **Full width**: No max-width constraint on sections, content centered within
- **Glass effects**: Semi-transparent cards with backdrop blur
- **Placeholder data**: All content hardcoded, editable later
- **No email capture**: CTAs open modal only, no form submissions
- **Contact page**: Separate page with contact form/details

---

*Ready for implementation. Awaiting approval to proceed.*
