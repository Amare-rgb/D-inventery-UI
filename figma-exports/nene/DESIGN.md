---
name: Precision Inventory
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#3e4945'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#6e7a75'
  outline-variant: '#bdc9c3'
  surface-tint: '#006b56'
  primary: '#006b56'
  on-primary: '#ffffff'
  primary-container: '#4eb69a'
  on-primary-container: '#004335'
  inverse-primary: '#72d9bb'
  secondary: '#5d5e61'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e5'
  on-secondary-container: '#636467'
  tertiary: '#5b5f63'
  on-tertiary: '#ffffff'
  tertiary-container: '#a2a5aa'
  on-tertiary-container: '#373b3f'
  error: '#DC3545'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#8ff5d7'
  primary-fixed-dim: '#72d9bb'
  on-primary-fixed: '#002018'
  on-primary-fixed-variant: '#005140'
  secondary-fixed: '#e2e2e5'
  secondary-fixed-dim: '#c6c6c9'
  on-secondary-fixed: '#1a1c1e'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#e0e3e8'
  tertiary-fixed-dim: '#c3c7cc'
  on-tertiary-fixed: '#181c20'
  on-tertiary-fixed-variant: '#43474b'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  success: '#28A745'
  warning: '#F59E0B'
  border-subtle: '#E5E7EB'
  text-primary: '#111827'
  text-muted: '#6B7280'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: jetbrainsMono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  baseline: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 32px
  margin-mobile: 16px
  stack-compact: 8px
  stack-default: 16px
---

## Brand & Style

This design system is built for high-performance inventory management and point-of-sale environments. The brand personality is **authoritative, precise, and reliable**, designed to instill confidence in business owners managing complex logistics. 

The aesthetic follows a **Modern Corporate** movement with a lean toward **Minimalism**. It prioritizes utility and data density without sacrificing clarity. The interface should feel like a high-precision tool: clean lines, generous whitespace to reduce cognitive load in data-heavy views, and a sophisticated color application that highlights critical actions while keeping the background "quiet" for extended focus. The emotional goal is to provide the user with a sense of total control and "Dream More" scalability.

## Colors

The palette is anchored by a **Deep Teal (#4EB69A)**, which serves as the primary action color. This hue is associated with growth, stability, and professional modernism. 

- **Primary**: Used for main CTAs, active states, and brand highlights.
- **Secondary/Tertiary**: Deep, professional blacks and grays used for navigation backgrounds and strong headers to ground the interface.
- **Neutral**: A crisp white and near-white gray system for surfaces, ensuring the data remains the hero of the application.
- **Named Colors**: Functional colors (success, warning, error) are strictly reserved for status-driven data points like stock levels and transaction results.

## Typography

This design system utilizes **Hanken Grotesk** for headlines to provide a sharp, contemporary edge, and **Inter** for all body and functional text to ensure maximum legibility at small sizes. 

For SKU numbers, barcodes, and inventory counts, a monospaced font (**JetBrains Mono**) is introduced to ensure that numerical data aligns perfectly in vertical columns, facilitating faster scanning of stock lists. Use `label-md` for overlines and small headers to categorize information without adding bulk.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for desktop views, transitioning to a single-column layout for mobile devices. 

- **Data Density**: For POS and Inventory views, use a "compact" vertical rhythm (8px spacing) to maximize information visibility above the fold. 
- **Marketing/Landing Pages**: Use a "relaxed" rhythm with 64px+ section gaps to allow the brand message to breathe.
- **Breakpoints**: 
  - Mobile: < 600px (4 columns)
  - Tablet: 600px - 1024px (8 columns)
  - Desktop: > 1024px (12 columns)

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. This maintains a "flat" and fast performance feel.

- **Level 0 (Base)**: Background Surface (#F8F9FA).
- **Level 1 (Cards/Containers)**: Pure White (#FFFFFF) with a 1px border (#E5E7EB). No shadow.
- **Level 2 (Dropdowns/Modals)**: Pure White (#FFFFFF) with a subtle, 8% opacity gray shadow (0px 4px 12px) to suggest physical overlay without cluttering the UI.
- **Interactive Depth**: Elements like buttons should use a slight color shift (darkening the primary color) on hover rather than an elevation change.

## Shapes

The design system uses a **Soft (0.25rem)** roundedness level. This provides a balance between the precision of a sharp-edged professional tool and the approachability of a modern SaaS product. 

- **Buttons & Inputs**: 4px (0.25rem) corner radius.
- **Large Cards/Modals**: 8px (0.5rem) corner radius.
- **Status Pills**: Fully rounded (pill-shaped) to distinguish them from interactive buttons.

## Components

- **Buttons**: Primary buttons use the Primary Teal with white text. Secondary buttons use the Secondary Black with white text. Ghost buttons use a 1px border and Text Primary.
- **Inputs**: Standardized height of 40px for desktop. Use a 1px neutral-300 border that changes to Primary Teal on focus. Labels should always be visible (never use placeholder-only labels).
- **Data Tables**: The core of the system. Use alternating row stripes (Zebra striping) with very low contrast gray (#F9FAFB). Header rows should be slightly darker (#F3F4F6) with bold labels.
- **Status Chips**: Use "Low Contrast" styles—a light background tint of the status color with high-contrast text (e.g., Light Green background with Dark Green text).
- **Inventory Cards**: For mobile views, use a simplified card format with the SKU in `data-mono` and the stock level highlighted in the top right corner.