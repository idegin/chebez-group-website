# CHEBEZ GROUP DESIGN SYSTEM

## Frontend Design Guide & UI Specification

**Version:** 1.0

---

# Overview

This document defines the complete visual language, interaction patterns, component standards, spacing system, and frontend implementation guidelines for the Chebez Group website.

The objective is to create a premium corporate website that communicates trust, professionalism, innovation, and scale while maintaining consistency across the parent company and all subsidiaries.

The design language should combine the sophistication of modern corporate websites with the warmth and accessibility expected from businesses serving industrial, real estate, and consumer markets.

---

# Design Principles

The website should embody the following characteristics:

* Premium
* Clean
* Spacious
* Professional
* Trustworthy
* Modern
* Human-centered
* Elegant
* Timeless
* Performance-first

Avoid visual clutter. Every element should have a purpose.

---

# Visual Personality

The interface should feel like a blend of:

* Siemens
* Schneider Electric
* Caterpillar
* JLL
* CBRE
* Nestlé Health Science
* Stripe
* Apple Business
* Microsoft

Large typography, generous whitespace, excellent photography, and restrained use of color.

---

# Brand Identity

Every color below is implemented as a full 50–950 ramp in `app/globals.css`, which is the single source of truth for tokens. The ramps are generated in OKLCH so lightness steps are perceptually even, matching the Tailwind v4 palette method. Reference them as Tailwind utilities (`bg-brand-500`, `text-navy-900`), never as raw hex.

| Token | Ramp | Brand hex sits at |
| --- | --- | --- |
| `brand` | Primary green | `brand-500` = `#2BC48B` |
| `navy` | Secondary navy | `navy-900` = `#01233F` |
| `lime` | Green accent | `lime-500` = `#99CC66` |
| `teal` | Dark teal | `teal-950` = `#003333` |
| `neutral` | Greys | as listed below |
| `success` / `warning` / `error` / `info` | Semantic | see Semantic Colors |

## Primary Color

```css
#2BC48B   /* brand-500 */
```

Purpose

* Primary CTA fills
* Active states
* Highlights
* Icons
* Success indicators
* Accents on dark navy sections

### Contrast rules — non-negotiable

`#2BC48B` is a light green. It carries **2.24:1 against white**, which fails WCAG AA for text and for UI borders. Two rules follow, and both are load-bearing for the WCAG 2.2 AA / Lighthouse 100 targets stated at the end of this document:

* **Never put white text or white icons on `brand-500`.** Text sitting on the green must be `navy-950` (`--color-on-brand`), which gives **8.60:1**.
* **Never use `brand-500` as text on white or on `canvas`.** Green text on a light surface must be `brand-700` (`#00875C`, **4.55:1**). This is the `--color-link` token.

`brand-500` on `navy-900` is 7.13:1, so the green is at its strongest as an accent on dark sections — that is where it should do most of its work.

---

## Secondary Color

```css
#01233F   /* navy-900 */
```

Purpose

* Headers
* Footer
* Navigation
* Hero overlays
* Large backgrounds
* Text emphasis
* Body text (`--color-ink`), 15.99:1 on white

---

## Supporting Colors

### Surface

```css
#FFFFFF
```

---

### Background

```css
#F8FAFB
```

---

### Light Gray

```css
#E6E6E6
```

Borders

Cards

Inputs

Dividers

---

### Green Accent

```css
#99CC66
```

Secondary highlights

Badges

Charts

Statistics

---

### Dark Teal

```css
#003333
```

Dark backgrounds

Premium sections

Feature banners

---

### Black

```css
#000000
```

Rarely used.

Reserved for maximum contrast.

---

# Neutral Palette

```text
50  #FAFAFA
100 #F5F5F5
200 #EEEEEE
300 #E6E6E6
400 #CCCCCC
500 #999999
600 #666666
700 #444444
800 #333333
900 #1A1A1A
950 #0D0D0D
```

`neutral-500` (`#999999`) is 2.85:1 on white and is **decorative only** — placeholders, disabled text, hairlines. The lightest neutral that passes AA for body text on white is `neutral-600` (`#666666`, 5.74:1), which is the `--color-ink-muted` token for supporting copy.

---

# Semantic Colors

## Success

```css
#2BC48B
```

---

## Warning

```css
#F6B93B
```

---

## Error

```css
#E74C3C
```

---

## Info

```css
#3498DB
```

---

# Gradients

## Corporate Green

```css
#2BC48B → #99CC66
```

---

## Corporate Navy

```css
#01233F → #003333
```

---

## Hero Overlay

```css
rgba(1,35,63,.88)
```

---

# Typography

## Primary Font

### Manrope

Reason

Modern

Professional

Excellent readability

Perfect for corporate interfaces

Google Font

Weights

```
300
400
500
600
700
800
```

---

## Secondary Font

### Plus Jakarta Sans

Used for

Buttons

Navigation

Small UI labels

Cards

---

## Optional Display Font

### DM Serif Display

Used only for

Large marketing headlines

Never body copy.

---

# Typography Scale

The sizes below are the **desktop** targets. In `globals.css` the headings are implemented as fluid `clamp()` values that scale with the viewport and land exactly on these numbers at 1280px and above, so a 64px hero does not overflow a 375px phone. Body and smaller sizes are fixed. Use the named utilities — `text-display`, `text-h1`…`text-h6`, `text-lead`, `text-body`, `text-small`, `text-caption`, `text-tiny` — which carry their own line-height, letter-spacing, and weight.

## Hero Display

64px (fluid from 40px)

700

1.1 line height

---

## H1

52px

700

---

## H2

42px

700

---

## H3

34px

600

---

## H4

28px

600

---

## H5

22px

600

---

## H6

18px

600

---

## Large Paragraph

20px

400

---

## Body

18px

400

---

## Small Text

16px

400

---

## Caption

14px

400

---

## Tiny

12px

500

---

# Line Heights

Heading

115%

Paragraph

170%

Lists

180%

---

# Letter Spacing

Headings

-2%

Paragraph

0%

Buttons

2%

Uppercase labels

5%

---

# Grid System

Desktop

12 Columns

---

Tablet

8 Columns

---

Mobile

4 Columns

---

Container Width

```text
1440px
```

Content Width

```text
1280px
```

Reading Width

```text
760px
```

---

# Spacing System

Based on 8px.

```
4
8
12
16
24
32
40
48
56
64
72
80
96
120
160
```

Never use arbitrary spacing.

---

# Border Radius

Buttons

```
14px
```

---

Inputs

```
14px
```

---

Cards

```
24px
```

---

Large Sections

```
32px
```

---

Images

```
24px
```

---

Floating Cards

```
28px
```

---

Badges

```
999px
```

(Pill)

---

# Shadows

## Small

Soft elevation

---

## Medium

Cards

---

## Large

Hero cards

Floating components

---

Never use harsh shadows.

Opacity should remain below 15%.

---

# Icon System

## Library

**React Icons**

Recommended icon packs:

* **Material Design Icons (Md)**
* **Phosphor Icons (Pi)**
* **Remix Icons (Ri)**
* **Tabler Icons (Tb)**
* **Heroicons 2 (Hi2)**

Primary recommendation:

**Phosphor Icons (Pi)**

Reasons:

* Consistent stroke weight
* Modern aesthetic
* Excellent coverage
* Supports filled and outlined variants
* Highly scalable

Guidelines:

* Default size: 20px
* Section icons: 32–48px
* Feature icons: 48–64px
* Maintain consistent stroke style throughout a page.

---

# Photography

Photography should be authentic.

Avoid stock-looking imagery.

Preferred:

Industrial factories

Construction

Real estate

Healthy lifestyle

Natural food

Corporate leadership

Drone imagery

Manufacturing

---

# Illustration Style

Minimal.

No cartoons.

Prefer:

* Isometric
* Thin-line
* Monochromatic illustrations

---

# Buttons

## Primary

Background `brand-500`

Text `navy-950` (`--color-on-brand`) — **not white.** White on the brand green is 2.24:1 and fails AA; navy on green is 8.60:1. This also reads as the more considered choice: green-with-white is the default every corporate site reaches for.

Radius `rounded-button` (14px)

Shadow `shadow-brand`

Hover

Lift by 2px

`brand-400` — the green gets *brighter*, not darker, so contrast against the navy label improves to 10.46:1 on hover rather than degrading

---

## Secondary

Background `surface` (white)

Border `navy-900`

Text `navy-900`

Hover

Background `navy-900`

White text (15.99:1)

---

## Ghost

Transparent

Dark text

Hover

Light gray background

---

## Text Button

No border

Arrow icon

Animated underline

---

# Inputs

Rounded

14px radius

Large padding

Floating labels preferred

Error state

Success state

Disabled state

Focus ring

Primary Green

---

# Cards

Cards should feel premium.

Large padding

Rounded

Subtle shadows

Hover lift

Animated border

---

# Navigation

Height

88px

Sticky

Blur background after scrolling

Mega menu for Companies

Smooth transitions

---

# Mega Menu

Companies dropdown should display:

Logo

Image

Description

CTA

Products

Industries

---

# Hero Sections

Minimum height

90vh

Large typography

High-quality imagery

Overlay

Gradient

Primary CTA

Secondary CTA

Statistics

---

# Animations

Library

Framer Motion

---

Duration

200ms

300ms

500ms

---

Easing

easeOut

easeInOut

spring for cards

---

Animations

Fade

Slide Up

Scale

Reveal

Parallax (light)

Counter animation

---

Avoid excessive motion.

---

# Scroll Behaviour

Smooth scrolling

Section reveal animations

Sticky navigation

Scroll progress indicator

Back-to-top button

---

# Images

Use Next.js Image component.

Always include:

Alt text

Blur placeholder

Responsive sizing

WebP/AVIF preferred

---

# Component Library

Required reusable components:

* Header
* Footer
* Mega Menu
* Hero Banner
* CTA Banner
* Breadcrumb
* Company Card
* Service Card
* Product Card
* Leadership Card
* Value Card
* Statistic Card
* Timeline
* FAQ Accordion
* Testimonial Card
* News Card
* Gallery
* Contact Form
* Newsletter Form
* Office Card
* Tabs
* Carousel
* Modal
* Drawer
* Toast
* Pagination
* Search Bar
* Filters
* Badge
* Breadcrumbs
* Loading Skeleton
* Empty State
* Error State

---

# Forms

Large inputs

Clear labels

Inline validation

Accessible error messages

Loading state

Success confirmation

Spam protection

---

# Accessibility

Minimum WCAG 2.2 AA compliance.

Contrast ratio ≥ 4.5:1

Keyboard navigation

Visible focus indicators

Semantic HTML

Screen reader support

Reduced motion support

Alt text for all meaningful images

Proper ARIA roles where needed

---

# Responsive Breakpoints

```text
Mobile      0–639px
Small Tab   640–767px
Tablet      768–1023px
Laptop      1024–1279px
Desktop     1280–1535px
Wide        1536px+
```

Design mobile-first, progressively enhancing layouts for larger screens.

---

# Section Layout Pattern

Every major section should follow a consistent structure:

1. Eyebrow label (optional)
2. Section title
3. Supporting description
4. Primary content
5. Supporting CTA (optional)

Maintain vertical rhythm with 80–120px spacing between major sections on desktop.

---

# Imagery & Media Guidelines

Each subsidiary should establish its own visual identity while remaining within the Group brand:

### Chebez Group

* Corporate headquarters
* Executive meetings
* Diverse industries
* Innovation and leadership
* Infrastructure

### Chebez Global Venture Ltd

* Manufacturing plants
* Industrial machinery
* Calcium carbonate production
* Copper wire
* Logistics
* Warehouses

### IGA Global

* Premium residential developments
* Modern architecture
* Land acquisition
* Property inspections
* Communities
* Aerial estate photography

### Body Plant

* Natural ingredients
* Date fruits
* Healthy families
* Product lifestyle photography
* Wellness
* Sustainable production

---

# Microinteractions

Use subtle interactions to improve usability:

* Buttons slightly elevate on hover
* Cards translate upward by 4–8px
* Icons rotate or scale subtly where appropriate
* Underlines animate on text links
* Counters animate into view
* Images gently zoom on hover (max 1.05 scale)
* Accordions animate height and opacity
* Form fields highlight smoothly on focus

Animations should never delay task completion.

---

# Data Visualization

Charts and infographics should use the brand palette consistently:

* Primary: #2BC48B
* Secondary: #01233F
* Accent: #99CC66
* Supporting neutrals for grids and axes

Avoid more than five colors in a single chart.

---

# Dark Sections

Dark backgrounds should use:

* Background: #01233F or #003333
* White headings
* Soft gray supporting text
* Green accents for CTAs and highlights

Do not place long-form body text directly on saturated green backgrounds.

---

# Performance Guidelines

* Lighthouse Performance target: **95+**
* Accessibility target: **100**
* Best Practices target: **100**
* SEO target: **100**

Optimize with:

* Lazy loading below-the-fold images
* Font subsetting and preloading
* Route-based code splitting
* SVG icons instead of raster assets
* Image compression (WebP/AVIF)
* Minimal third-party scripts

---

# SEO Design Considerations

Design should support:

* Clear H1–H6 hierarchy
* Schema-ready layouts
* Breadcrumb navigation
* Optimized Open Graph images
* Structured article cards for News
* Clean, readable URLs
* Internal linking between subsidiaries and related services

---

# UI States

Every interactive component must define:

* Default
* Hover
* Focus
* Active
* Disabled
* Loading
* Success
* Error

No component should exist with only a default state.

---

# Component Naming Convention

Adopt a consistent design system taxonomy:

* `Button`
* `ButtonGroup`
* `Input`
* `Textarea`
* `Select`
* `Checkbox`
* `Radio`
* `Switch`
* `Card`
* `Section`
* `Hero`
* `Navbar`
* `MegaMenu`
* `Footer`
* `Modal`
* `Drawer`
* `Accordion`
* `Tabs`
* `Badge`
* `Avatar`
* `Breadcrumb`
* `Pagination`
* `Toast`

Variants should follow a predictable naming scheme (e.g., `primary`, `secondary`, `outline`, `ghost`, `destructive`).

---

# Design Quality Checklist

Before implementation is considered complete, every screen should satisfy the following:

* Consistent spacing using the 8px spacing system
* Typography adheres to the defined scale
* Colors use only approved tokens
* Icons come from the approved React Icons packs
* Images are optimized and professionally curated
* Components support all interaction states
* Responsive layouts work seamlessly across all breakpoints
* Accessibility standards meet WCAG 2.2 AA
* Animations remain subtle and purposeful
* Page load remains fast with optimized assets
* Cross-linking between Chebez Group and its subsidiaries is present where relevant
* Every page includes a clear primary call-to-action
* The interface reflects a premium corporate identity across the entire experience

This design system should be treated as the single source of truth for UI/UX designers and frontend developers, ensuring a cohesive, scalable, accessible, and high-performance website that accurately represents the Chebez Group brand and its subsidiaries.
