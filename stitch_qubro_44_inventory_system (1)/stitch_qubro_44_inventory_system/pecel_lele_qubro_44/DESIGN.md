---
name: Pecel Lele Qubro 44
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#3f4944'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#6f7973'
  outline-variant: '#bec9c2'
  surface-tint: '#1b6b51'
  primary: '#004532'
  on-primary: '#ffffff'
  primary-container: '#065f46'
  on-primary-container: '#8bd6b7'
  inverse-primary: '#8bd6b6'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fc'
  on-secondary-container: '#57657a'
  tertiary: '#393d3f'
  on-tertiary: '#ffffff'
  tertiary-container: '#505456'
  on-tertiary-container: '#c5c8ca'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a6f2d1'
  primary-fixed-dim: '#8bd6b6'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#00513b'
  secondary-fixed: '#d5e3fc'
  secondary-fixed-dim: '#b9c7df'
  on-secondary-fixed: '#0d1c2e'
  on-secondary-fixed-variant: '#3a485b'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '500'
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
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a high-end restaurant inventory management environment. It prioritizes operational efficiency and clarity while maintaining a premium, "farm-to-table" sophistication. The brand personality is professional, precise, and fresh, aimed at restaurateurs who value both aesthetic quality and data-driven growth.

The design style is **Corporate Modern with Glassmorphism accents**. It utilizes a systematic approach to data visualization, softened by translucent layers and high-quality typography. This balance ensures the interface feels like a professional tool rather than a generic utility, evoking a sense of calm control over complex logistics.

## Colors

This design system utilizes a palette centered on "Emerald Professionalism."

*   **Primary (Emerald Green):** Used for primary actions, success states, and brand-critical navigation elements. It represents freshness and the growth of the business.
*   **Secondary (Slate Gray):** Employed for iconography, secondary text, and UI borders to maintain a grounded, technical feel.
*   **Neutral (Slate Deep):** Reserved for high-contrast text and critical UI anchors.
*   **Surface/Background:** A clean, slightly cool white (#F8FAFC) serves as the canvas, allowing the primary emerald to stand out without visual fatigue.

## Typography

The system uses a dual-font strategy. **Outfit** is utilized for headings and display elements to provide a modern, geometric character that feels premium. **Inter** is used for all body text, data tables, and labels to ensure maximum legibility and a systematic, clean feel.

Large display sizes use tighter letter spacing to maintain a "locked-in" editorial look. Data-heavy labels use medium or semi-bold weights to remain distinct even at small sizes.

## Layout & Spacing

The design system follows a **Fluid Grid** model based on an 8px square rhythm. 

- **Desktop:** 12-column grid with 24px gutters. Sidebars are fixed at 280px, with the main content area fluidly adjusting.
- **Tablet:** 8-column grid with 16px gutters.
- **Mobile:** 4-column grid with 16px gutters.

Spacing should favor generous white space (32px - 64px) between major sections to prevent the inventory data from feeling overwhelming. Use inner padding of 24px for cards to maintain the premium feel.

## Elevation & Depth

This design system uses a combination of **Glassmorphism** and **Ambient Shadows** to create a multi-dimensional workspace.

- **The Base:** The lowest level is a solid neutral-off-white.
- **The Cards:** Primary content containers use a subtle background blur (Backdrop Filter: blur(12px)) combined with a 40% transparent white fill.
- **Shadows:** Instead of single-layer shadows, use triple-layered "Soft Ambient" shadows. 
    - Layer 1: 0 2px 4px rgba(0,0,0,0.02)
    - Layer 2: 0 10px 20px rgba(0,0,0,0.04)
    - Layer 3: 0 20px 40px rgba(0,0,0,0.04)
- **Borders:** Containers should have a 1px solid border in a very light slate (#E2E8F0) to define edges within the blurred layers.

## Shapes

The shape language is consistently "Rounded" to soften the industrial nature of inventory management.

- **Standard Elements:** 0.5rem (8px) radius for buttons and input fields.
- **Cards & Modals:** 1rem (16px) radius to emphasize the glassmorphic structure.
- **Badges/Chips:** Full pill-shape (999px) for status indicators and category tags.

## Components

### Data Tables
Tables are the heart of the system. Use a "seamless" look where table headers have a subtle slate-gray background (#F1F5F9) and 0px border-radius at the bottom. Row hover states should use a very faint emerald tint (#ECFDF5).

### Metric Cards
Sleek, glassmorphic cards displaying key KPIs. Each card features a high-contrast icon container (primary emerald background at 10% opacity) with a solid emerald icon.

### Buttons
- **Primary:** Solid Emerald Green with white text, using a subtle inner-glow on hover.
- **Secondary:** Ghost style with a Slate Gray border and transparent background.

### Badges
Status indicators (In Stock, Low Stock, Out of Order) must be pill-shaped. Use low-saturation background colors with high-saturation text for readability (e.g., "Low Stock" uses a soft amber background with dark amber text).

### Input Fields
Inputs use a minimal approach: 1px slate-gray border that transforms to 2px Emerald Green on focus. Floating labels are preferred to maintain vertical space in dense forms.