---
name: "EDU-X Futuristic Learning"
description: "A precision-engineered, futuristic educational design system pairing deep navy authority, electric blue and cyan accents, and crisp off-white surfaces."
---

## Overview

EDU-X embodies a futuristic, precision-engineered educational aesthetic built for aspiring and professional software developers. The interface balances authoritative depth with approachable clarity: crisp off-white canvases (`#F7F8FA`) and pure white elevated cards keep long-form course discovery effortless to scan, while deep navy (`#08163F`) hero and footer anchors, electric blue (`#087EB8`) actions, and luminous cyan (`#38C5E5`) and teal (`#119DB1`) highlights evoke a modern coding studio.

The visual language blends **Modern Tech Editorial** structure with subtle **Luminous Depth**: rounded cards, clean geometric typography, subtle directional gradients, and soft blue-cyan edge glows on interactive focal points.

## Colors

The palette preserves EDU-X's five core brand colors verbatim—`navy`, `blue`, `cyan`, `teal`, and `off-white`—paired with contrast-verified surface, text, and container tokens derived from their tonal spreads.

- **Brand Navy (`#08163F`):** Primary structural anchor for headings, dark hero/footer sections, and high-contrast typography.
- **Brand Blue (`#087EB8`):** Primary interactive action color for buttons, active states, and focus rings.
- **Brand Cyan (`#38C5E5`):** Luminous highlight for futuristic glows, active indicators, and dark-surface accents.
- **Brand Teal (`#119DB1`):** Secondary accent for category tags, badges, and gradient transitions.
- **Brand Off-White (`#F7F8FA`):** Primary page background surface for airy, distraction-free reading.

```yaml
colors:
  navy: "#08163F"
  on-navy: "#FFFFFF"
  blue: "#087EB8"
  on-blue: "#060606"
  cyan: "#38C5E5"
  on-cyan: "#08163F"
  teal: "#119DB1"
  on-teal: "#08163F"
  off-white: "#F7F8FA"
  on-off-white: "#08163F"
  primary: "#087EB8"
  on-primary: "#060606"
  primary-container: "#CAE6FF"
  on-primary-container: "#001E30"
  secondary: "#08163F"
  on-secondary: "#FFFFFF"
  secondary-container: "#DCE1FF"
  on-secondary-container: "#0B1841"
  accent: "#38C5E5"
  on-accent: "#08163F"
  accent-container: "#D9F5FF"
  on-accent-container: "#003641"
  teal-container: "#D4F7FF"
  on-teal-container: "#00363E"
  surface: "#F7F8FA"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F0F1F3"
  surface-container: "#E6F2FF"
  surface-container-high: "#DCE1FF"
  on-surface: "#08163F"
  on-surface-variant: "#444749"
  outline: "#757779"
  outline-variant: "#C5C7C8"
  success: "#006876"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

EDU-X pairs **Space Grotesk** for geometric, futuristic display and section headings with **Ubuntu** for warm, highly legible body copy and **Space Mono** for technical metadata such as course durations, skill levels, and code-inspired labels. Every display and headline token above `32px` includes a dedicated `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Ubuntu"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Space Grotesk"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Ubuntu"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) with `24px` gutters and generous `64px` vertical section rhythm. Mobile layouts (`390px`) collapse multi-column course and benefit grids to a single-column stack with `16px` page margins and `40px` section spacing. All spacing values follow an `8px` base grid (with `4px` half-steps for tight metadata).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
  page-margin-mobile: 16px
  page-margin-desktop: 32px
```

## Elevation & Depth

EDU-X conveys depth through **Tonal Layering and Luminous Blue-Cyan Accents** rather than heavy drop shadows:
- Page backgrounds sit on `surface` (`#F7F8FA`), while interactive course cards and review cards sit on `surface-container-lowest` (`#FFFFFF`) with crisp `1px` `outline-variant` borders.
- Primary CTAs and hovered cards feature subtle, diffused blue-cyan ambient glow (`0 8px 24px -4px rgba(8, 126, 184, 0.22)`) and delicate cyan border highlights.
- Hero and footer bands invert to `navy` (`#08163F`) with subtle radial cyan/teal gradients (`#38C5E5` / `#119DB1` at low opacity) to create futuristic depth without sacrificing text legibility.

## Shapes

Cards, search inputs, and containers use generous rounded corners to feel approachable and modern, while badges and filter pills use full pill radii. Inner media frames step down in radius relative to their parent card padding.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp, responsive, and futuristic. Hovering a course card gently lifts it (`translateY(-2px)`) while illuminating its cyan/blue edge glow; button presses and filter pill switches respond within `150ms`. Only `transform`, `opacity`, and color/border properties are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Encouraging, clear, and forward-looking. Speak directly to learners building real engineering skills without hollow hype.
- **Capitalisation:** Title Case for navigation links, course titles, and primary CTA buttons (`Explore Courses`, `Start Learning`, `Enroll Now`); sentence case for descriptions, benefits, and student reviews.
- **Terminology:** Use "Course" (not "Class"), "Skill Level" (`Beginner`, `Intermediate`, `Advanced`), and "Duration" (`8 Weeks`, `12 Hours`).
- **Action Labels:** Verb-first, outcome-focused labels (`Explore Courses`, `Start Learning`, `Enroll Now`, `Filter Courses`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
