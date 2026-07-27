---
name: Global Logic System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#424656'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737687'
  outline-variant: '#c3c6d8'
  surface-tint: '#0052dd'
  primary: '#004ccd'
  on-primary: '#ffffff'
  primary-container: '#0f62fe'
  on-primary-container: '#f3f3ff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#913e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#b85000'
  on-tertiary-container: '#fff1eb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174c'
  on-primary-fixed-variant: '#003da9'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#783200'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  ocean-blue: '#1E3A8A'
  success-green: '#16A34A'
  border-light: '#E2E8F0'
  text-secondary: '#475569'
  surface-alt: '#F1F5F9'
typography:
  headline-xl:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered for the high-stakes world of enterprise logistics, where precision, reliability, and global scale are paramount. The aesthetic is "White-First Professional"—prioritizing vast amounts of whitespace to reduce cognitive load while managing complex data. 

The design style is **Corporate / Modern** with a lean toward **Minimalism**. It avoids unnecessary decorative elements, instead using structured layouts and high-quality imagery to convey authority. The interface should feel like a high-end control center: expansive, clear, and unflappable. By combining the approachable clarity of a SaaS product with the industrial weight of a global freight leader, the system evokes a sense of "Logistics Engineering."

- **Tone:** Authoritative, Efficient, Transparent.
- **Visual Principles:** Large whitespace, rigid grid structures, and "Subtle Elevation" for interactive depth.

## Colors

The palette is anchored by **Pure White (#FFFFFF)** to ensure a clean, premium feel that stands out in a sector often cluttered with legacy software. 

- **Primary Brand Color:** Professional Blue is used for primary actions and active states, signaling technology and trust.
- **Primary Text (Deep Navy):** Used for headings and primary body copy to ensure maximum legibility and a serious corporate tone.
- **Accent (Premium Orange):** Reserved strictly for high-priority CTAs, alerts, or status indicators that require immediate attention (e.g., "Track Shipment").
- **Surface Strategy:** Use **Soft Gray (#F8FAFC)** for page backgrounds and **Light Gray (#F1F5F9)** for subtle section differentiation. This tiered neutral approach creates a soft depth without relying on heavy borders.

## Typography

This design system uses a dual-font strategy to balance character with utility.

- **Manrope (Headings):** Selected for its geometric yet modern construction. Used in Bold and ExtraBold weights to provide an authoritative "Logistics Leader" voice. Large headlines should use tighter letter spacing for a more compact, impactful look.
- **Inter (Body & Labels):** The industry standard for high-density data. It ensures that tracking numbers, manifests, and technical specs remain highly legible at all sizes.
- **Hierarchy:** Use `label-md` (uppercase) for small section headers or categories to provide a clear structural anchor for the eye.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop to maintain a premium, editorial-like feel, while transitioning to a fluid model for mobile devices.

- **Grid:** A 12-column grid system is used for primary page layouts. 
- **Rhythm:** An 8px linear scale is used for vertical spacing (stacking). 
- **Breakpoints:**
  - **Desktop (1280px+):** 12 columns, 64px margins. Content is centered with a max-width to prevent line lengths from becoming unreadable.
  - **Tablet (768px - 1279px):** 8 columns, 32px margins.
  - **Mobile (Up to 767px):** 4 columns, 20px margins. Headlines scale down significantly to ensure they do not wrap awkwardly.
- **Whitespace:** Emphasize generous padding within cards (min 32px) and between sections (min 120px) to maintain the "premium" enterprise positioning.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Ambient Shadows**. This design system avoids harsh borders in favor of soft, enterprise-grade elevation.

- **Surface Levels:**
  - **Level 0 (Background):** `#F8FAFC`.
  - **Level 1 (Cards/Containers):** `#FFFFFF` with a very soft, diffused shadow (0px 4px 20px rgba(15, 23, 42, 0.05)).
  - **Level 2 (Hover/Active):** A slightly more pronounced shadow with a subtle Y-axis offset to simulate "lift" (0px 10px 30px rgba(15, 23, 42, 0.08)).
- **Outlines:** Use `#E2E8F0` for low-contrast outlines on inputs and secondary containers where shadow-based elevation is not appropriate.

## Shapes

The shape language is consistently **Rounded**, utilizing a 12px (0.75rem) to 16px (1rem) radius. 

- **Standard Elements:** Buttons, input fields, and small UI widgets use a 12px radius.
- **Large Containers:** Content cards and modal windows use a 16px radius.
- **Philosophy:** This level of roundedness softens the industrial nature of logistics, making the software feel modern and user-friendly without losing its professional edge.

## Components

- **Buttons:**
  - **Primary:** Filled `#0F62FE`, white text. Solid 12px radius. On hover: subtle lift and a slight darken of the blue.
  - **Secondary:** White background, `#0F62FE` border and text. On hover: light blue ghost background tint.
- **Cards:** White background, 16px radius, soft ambient shadow. Cards should never have a dark border; use light `#E2E8F0` only if necessary for separation.
- **Input Fields:** 12px radius, `#F8FAFC` background, and `#E2E8F0` border. Active state uses a 2px `#0F62FE` ring.
- **Chips/Status:** High-contrast for visibility. "In Transit" (Blue), "Delivered" (Success Green), "Delayed" (Accent Orange). Use light background tints with dark text for high legibility.
- **Icons:** Use Lucide/Heroicons (2px stroke). Icons should be monochromatic (Deep Navy) unless used as an primary action or status indicator.
- **Imagery:** Large, high-resolution photography of real-world assets. Images should be placed in 16px rounded containers with a slight grayscale or cool-tone filter to match the brand palette.