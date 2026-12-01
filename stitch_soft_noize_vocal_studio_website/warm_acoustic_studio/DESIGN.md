---
name: Warm Acoustic Studio
colors:
  surface: '#fcf9f5'
  surface-dim: '#dcdad6'
  surface-bright: '#fcf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ef'
  surface-container: '#f0edea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e5e2de'
  on-surface: '#1c1c1a'
  on-surface-variant: '#524347'
  inverse-surface: '#31302e'
  inverse-on-surface: '#f3f0ed'
  outline: '#847377'
  outline-variant: '#d6c1c6'
  surface-tint: '#8d4960'
  primary: '#61253c'
  on-primary: '#ffffff'
  primary-container: '#7d3c53'
  on-primary-container: '#ffadc6'
  inverse-primary: '#ffb0c8'
  secondary: '#93493c'
  on-secondary: '#ffffff'
  secondary-container: '#fea08f'
  on-secondary-container: '#783529'
  tertiary: '#3d3a33'
  on-tertiary: '#ffffff'
  tertiary-container: '#545149'
  on-tertiary-container: '#c9c4ba'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9e2'
  primary-fixed-dim: '#ffb0c8'
  on-primary-fixed: '#3a061d'
  on-primary-fixed-variant: '#713249'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a6'
  on-secondary-fixed: '#3c0803'
  on-secondary-fixed-variant: '#753227'
  tertiary-fixed: '#e8e2d8'
  tertiary-fixed-dim: '#cbc6bc'
  on-tertiary-fixed: '#1d1b15'
  on-tertiary-fixed-variant: '#49463f'
  background: '#fcf9f5'
  on-background: '#1c1c1a'
  surface-variant: '#e5e2de'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 68px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 50px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 38px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 34px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  label-lg:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.04em
  label-md:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Source Sans 3
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3.5rem
---

## Brand & Style

This design system embodies acoustic quietude, warmth, and educational prestige for a private vocal and ear-training (solfeggio) studio in Wrocław. Tailored for adults and serious music students aged 18 to 65, the aesthetic is rooted in warm minimalism, editorial clarity, and quiet confidence. It rejects loud digital tropes—eschewing neon, garish gradients, and rapid motion—in favor of textural stillness, high legibility, tactile warmth, and an inviting, studio-grade discipline.

The visual language evokes the sensation of natural room acoustics: sound-diffusing warm wood, heavy acoustic felt, ivory sheet music, and the precise mechanical cadence of a metronome. Interactions should feel deliberate, grounded, and unhurried.

## Colors

The palette is strictly calibrated for warm acoustic calm, legibility, and WCAG AA compliance across light mode.

- **Primary (`#7D3C53` - Muted Plum):** Reserved strictly for primary call-to-actions, active navigation highlights, and definitive focal commitments. It provides resonant warmth without synthetic urgency.
- **Secondary (`#944A3D` - Deep Terracotta):** Used for contextual tags, solfeggio progression accents, and secondary interaction markers.
- **Tertiary (`#E5DFD5` - Architectural Sand Border):** Governs structural dividing lines, hairline borders, and subtle table delimiters. Keeps content compartmentalized without visual noise.
- **Neutral (`#222220` - Graphite Charcoal):** Anchor color for body and heading typography. Avoids harsh digital pitch black, maintaining optical softness against off-white canvas fields.
- **Canvas & Surface System:** 
  - Primary Canvas: `#FBF9F5` (Warm Ivory Sheet).
  - Secondary Elevated Surface / Panels: `#F4EFEB` (Muted Sand Paper).

Never use gradients. Color must remain flat, opaque, and intentional.

## Typography

The typographic pairing balances classical musical heritage with human-centered legibility:

- **Headlines (Playfair Display):** Conveys the artistic, vocal, and conservatory pedigree of the studio. Used for landing displays, section intros, and narrative titles. Rendered in medium to semi-bold weights to preserve hairline stems across warm canvas backgrounds.
- **Body & Functional UI (Source Sans 3):** Clean, open grotesque humanist typography optimized for readability across all adult cohorts. Standard text never drops below 18px (`body-md`), with a 1.6+ relative line-height to ensure reading comfort for lesson plans, vocal anatomy guides, and booking terms.
- **Labels & Micro-copy:** Rendered with tracked uppercase or semi-bold styling to establish structural hierarchy without relying on high visual weight.

## Layout & Spacing

The layout is built upon an expansive 12-column fluid grid system on desktop, collapsing to 6 columns on tablet and 4 columns on mobile. 

Generous negative space is foundational to the experience; it acts as visual silence, allowing content to breathe much like pauses in musical notation. Max-content container width is clamped to 1200px on high-resolution displays to preserve optimal line lengths for typography (60–75 characters per line).

Touch targets across mobile and desktop must maintain a minimum bounding box of 48px to serve students across all age tiers effortlessly.

## Elevation & Depth

This system avoids aggressive box shadows, floating effects, and blur-heavy glassmorphism. Visual depth is established through two grounded techniques:

1. **Tonal Planar Stacking:** Background layers move from the canvas (`#FBF9F5`) to raised cards and content modules (`#F4EFEB`).
2. **Hairline Delimitation:** A subtle 1px border (`#E5DFD5`) encloses cards, panels, and forms. 

When a floating component requires z-index priority (such as a time-slot picker or modal dialogue), use a single ambient, low-contrast diffuse shadow tinted with charcoal: `0 10px 30px -10px rgba(34, 34, 32, 0.08)`. Never use harsh, dark, or directional drop shadows.

## Shapes

Shapes reflect architectural discipline and tactile paper stationery. The roundedness is strictly **Soft (Scale 1)**:
- Standard UI modules, text fields, cards, and buttons use a baseline radius of `0.25rem` (4px).
- Structural containers and dialog frames scale up to `0.5rem` (8px).

Pill buttons and oversized border radii are explicitly prohibited to prevent juvenile or playful overtones. Edges should feel trimmed, tailored, and steady.

## Components

### Buttons
- **Primary Action:** Solid `#7D3C53` background with white text (`#FFFFFF`). Minimum height: 48px, horizontal padding: `space-lg`. Text styled with `label-lg`. Subtle hover shift to `#6E2D4A`. 
- **Secondary Action:** Transparent background with a 1px `#222220` or `#E5DFD5` border, text in `#222220`. Hover background fills with `#F4EFEB`.
- **Tertiary / Text Button:** Pure text with an underline offset of 4px in `#7D3C53`, no background container.

### Input Fields & Selects
- Background: `#FBF9F5` or pure `#FFFFFF` for clear affordance against `#F4EFEB` card surfaces.
- Border: 1px solid `#E5DFD5`. On focus, shifts to 1.5px solid `#7D3C53` without outer glow rings.
- Typography: Input text set to `body-md` (`#222220`); label set to `label-md` placed above the field with `space-xs` distance.
- Minimum height: 50px for effortless input on both touchscreens and desktop.

### Cards & Studio Service Modules
- Container: `#F4EFEB` background bounded by a 1px solid `#E5DFD5` border.
- Padding: `space-lg` (desktop), `space-md` (mobile).
- Structure: Clear hierarchy featuring a `headline-sm` title, a horizontal hairline divider (`#E5DFD5`), followed by lesson parameters, pricing in `body-md`, and a primary booking button.

### Chips & Filters (Lesson Type / Voice Range / Solfeggio Level)
- Inactive: `#FBF9F5` background, `#E5DFD5` border, `#222220` text, 36px height.
- Active: `#7D3C53` background, `#FFFFFF` text, borderless.
- Corner radius: `0.25rem` (4px), keeping alignment with the shape language.

### Checkboxes & Radios
- Size: 20px x 20px with a 3px border radius for checkboxes; circular for radios.
- Unchecked: 1.5px border `#E5DFD5`, interior matches input field background.
- Checked: `#7D3C53` fill with an ivory or white checkmark/dot.

### Studio-Specific Components: Audio Sample Bar & Lesson Scheduler
- **Audio Sample Row:** Clean horizontal band featuring a minimal play/pause glyph (48px square touch area in `#7D3C53`), a dynamic playback timeline line (`#E5DFD5` background with `#944A3D` elapsed fill), and lesson excerpt titling in `label-md`.
- **Lesson Slot Picker:** Multi-column calendar grid divided by hairline `#E5DFD5` borders. Available slots render in `#FBF9F5` with charcoal text; selected slots highlight in `#7D3C53` with crisp white text.