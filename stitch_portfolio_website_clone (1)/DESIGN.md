---
name: Professional Intelligence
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
  on-surface-variant: '#464651'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777682'
  outline-variant: '#c7c5d3'
  surface-tint: '#5256a6'
  primary: '#111266'
  on-primary: '#ffffff'
  primary-container: '#292c7b'
  on-primary-container: '#9498ed'
  inverse-primary: '#c0c1ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#192134'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e364a'
  on-tertiary-container: '#979fb7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#0a0961'
  on-primary-fixed-variant: '#3a3e8d'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style
The design system is built on a foundation of reliability, precision, and executive clarity. It targets a professional audience that values efficiency and structured data. The visual style is **Corporate / Modern**, leaning into a clean, systematic approach that feels established yet technologically advanced. It prioritizes high-quality typography and a balanced use of whitespace to evoke an emotional response of trust and intellectual focus.

## Colors
The palette is anchored by a professional Navy Blue primary, signaling authority and stability. Secondary slate tones provide a sophisticated bridge to the neutral grays used for backgrounds and borders. High-contrast tertiary darks are reserved for critical text and navigation elements. The default color mode is light, utilizing a pristine white surface to ensure maximum legibility and a contemporary enterprise feel.

## Typography
This design system employs a multi-font strategy to balance character with utility. **Manrope** is used for headlines to provide a modern, balanced, and slightly geometric professional look. **Inter** serves as the primary workhorse for body copy, ensuring exceptional legibility across all screen densities. **JetBrains Mono** is introduced for labels and technical metadata, reinforcing the precise, systematic nature of the interface.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy on desktop, centering content within a 1280px container to maintain readability. It utilizes a 12-column grid system with 24px gutters. On mobile devices, the system transitions to a fluid model with 16px side margins. Spacing is strictly governed by a 4px baseline grid, ensuring that all vertical and horizontal increments remain mathematically consistent and visually harmonious.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and subtle **Ambient Shadows**. Surfaces use a clear hierarchy of background (Neutral), surface-container (White), and surface-elevated (White with shadow). Shadows are extremely soft, using low-opacity primary-tinted hex codes (Navy) to ensure they feel integrated rather than "dirty." This creates a structured environment where information hierarchy is immediate and clear without the use of heavy borders.

## Shapes
The shape language is **Rounded**, striking a balance between approachable software and professional hardware. A 0.5rem (8px) corner radius is the standard for primary UI components like buttons and input fields. Larger containers and cards utilize 1rem (16px) or 1.5rem (24px) for a softer, more modern aesthetic that avoids the harshness of sharp corners while remaining more structured than a pill-based system.

## Components
- **Buttons:** Solid Navy Blue (#292C7B) with white Inter-medium text for primary actions. Secondary buttons use a slate-600 outline.
- **Input Fields:** 1px border in slate-200, 8px corner radius. Focused state shifts to a 2px Navy Blue border with a soft ambient glow.
- **Cards:** White background, 16px corner radius, and a level-1 ambient shadow.
- **Lists:** Clean dividers using slate-100, 16px vertical padding between items, utilizing Manrope-semibold for list item titles.
- **Chips:** Soft slate-100 backgrounds with JetBrains Mono labels for categorizing data or indicating status.
- **Navigation:** Top-tier navigation uses high-contrast tertiary dark colors to ground the experience, with Navy Blue active indicators.