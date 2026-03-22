# KSMS Website Frontend Architecture

A premium, parent-first website architecture for **KSMS – Kamaraj Higher Secondary School (Matriculation School, Chennai)** built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Product Positioning

- **Trustworthy:** clean layout, clear information hierarchy, transparent outcomes.
- **Premium:** elegant motion, curated spacing, restrained color palette.
- **Future-ready:** modular architecture, reusable components, scalable section model.
- **Skill-focused:** equal spotlight on academics + sports + post-school readiness.

## Proposed Folder Structure

```txt
.
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── first-grade/
│   │   └── page.tsx
│   ├── teachers/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── common/
│   │   ├── SectionHeading.tsx
│   │   ├── SectionShell.tsx
│   │   └── CTASection.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── SportsSection.tsx
│   │   ├── TeachersPreviewSection.tsx
│   │   ├── MissionVisionSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── GallerySection.tsx
│   └── motion/
│       ├── Reveal.tsx
│       └── Counter.tsx
├── data/
│   ├── achievements.ts
│   ├── gallery.ts
│   ├── sports.ts
│   ├── stats.ts
│   ├── teachers.ts
│   └── testimonials.ts
├── lib/
│   └── animations.ts
├── types/
│   └── index.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Page Layout Breakdown

### 1) Homepage (`/`)

1. Navbar (sticky, glassmorphism blur)
2. Hero with animated gradient + floating shapes
3. Quick trust stats (100% results, athletes, teachers)
4. Academic excellence block
5. Sports excellence block (50/50 learning philosophy)
6. Achievement counters (animated)
7. Teachers preview cards
8. Mission & Vision
9. Parent testimonials
10. Gallery grid with hover lift
11. CTA strip:
   - Admissions Open
   - Book Campus Visit
   - Contact Us
12. Footer

### 2) About Page (`/about`)

- Institution story + values
- Academic model split: Chrysalis (G1–5), Matriculation (G6–12)
- Skill-based learning approach
- Trust indicators and timeline highlights
- Mission & Vision recap
- CTA to admissions and visit booking

### 3) Teachers Page (`/teachers`)

- Faculty philosophy intro
- Teacher cards (photo, role, specialty, years)
- Mentoring model section (individual development)
- Student support model
- CTA for campus interaction

### 4) First Grade Institution (`/first-grade`)

- Separate route emphasized in navbar
- Post-12th training overview
- College placement prep tracks
- Outcomes and partner-style metrics
- Contact + counseling CTA

## Reusable Component Structure

- `SectionShell`: Consistent section spacing/container.
- `SectionHeading`: Shared heading format + optional kicker.
- `Reveal`: Scroll reveal wrapper using Framer Motion.
- `Counter`: Animated numeric counters for achievements/stats.
- `CTASection`: Generic CTA with 1–2 action buttons.
- `Navbar`/`Footer`: Global layout blocks.

## Framer Motion Animation Patterns

- **Section reveal:** fade + y-offset triggered with `whileInView`.
- **Staggered cards:** parent variant with child stagger.
- **Hero ambiance:** looping gradient/floating decorative blobs.
- **Counters:** animate 0→target when in viewport.
- **Hover interactions:** soft scale/lift on cards and gallery images.

Keep timing at `0.45–0.8s`, easing with `easeOut`, and avoid aggressive parallax for parent-friendly readability.

## Tailwind Styling Approach

- Semantic tokens via CSS variables in `globals.css`.
- Core theme: white, navy/royal blue, subtle gold accent.
- Rounded cards, soft shadows, 1px borders, gentle glass effect.
- Readability: max-width containers, generous line-height, high contrast.
- Mobile-first breakpoints with progressive enhancement.

## UI/UX Practices for Parents

- Surface outcomes early (results, safety, support, faculty quality).
- Keep CTA persistent and clear (“Admissions Open”, “Visit Campus”).
- Use friendly but professional tone.
- Reduce cognitive load with concise cards and scannable blocks.
- Maintain predictable navigation and contact visibility.

## Design System Recommendation (Starter)

- **Typography:** `Inter`/`Manrope`, heading-heavy with clear hierarchy.
- **Color tokens:**
  - `--ksms-blue`: primary brand
  - `--ksms-blue-dark`: heading/nav
  - `--ksms-gold`: accent highlights
  - `--ksms-surface`: card backgrounds
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64.
- **Radii:** 12 for cards, 16 for feature blocks, pill for CTA badges.
- **Motion standard:** minimal bounce, no abrupt transitions.

## Scalability Notes

- All content centralized in `/data` for easy CMS migration later.
- `types/` ensures schema consistency across pages.
- Sections are modular; reorder homepage without refactoring internals.
- Future backend can replace static data exports with API fetchers.
