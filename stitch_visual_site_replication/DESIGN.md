---
name: Lumina Career Systems
colors:
  surface: '#041329'
  surface-dim: '#041329'
  surface-bright: '#2c3951'
  surface-container-lowest: '#010e24'
  surface-container-low: '#0d1c32'
  surface-container: '#112036'
  surface-container-high: '#1c2a41'
  surface-container-highest: '#27354c'
  on-surface: '#d6e3ff'
  on-surface-variant: '#c4c6d0'
  inverse-surface: '#d6e3ff'
  inverse-on-surface: '#233148'
  outline: '#8d909a'
  outline-variant: '#43474f'
  surface-tint: '#a9c7ff'
  primary: '#a9c7ff'
  on-primary: '#073060'
  primary-container: '#002b5b'
  on-primary-container: '#7594ca'
  inverse-primary: '#405f91'
  secondary: '#ffdf9e'
  on-secondary: '#3f2e00'
  secondary-container: '#fabd00'
  on-secondary-container: '#6a4e00'
  tertiary: '#acc7ff'
  on-tertiary: '#002f67'
  tertiary-container: '#002a5e'
  on-tertiary-container: '#5992f2'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#a9c7ff'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#264778'
  secondary-fixed: '#ffdf9e'
  secondary-fixed-dim: '#fabd00'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#d7e2ff'
  tertiary-fixed-dim: '#acc7ff'
  on-tertiary-fixed: '#001a40'
  on-tertiary-fixed-variant: '#004491'
  background: '#041329'
  on-background: '#d6e3ff'
  surface-variant: '#27354c'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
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
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap: 80px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

This design system embodies a **High-Tech Corporate** aesthetic tailored for elite educational outcomes. It balances the authority of traditional academia with the velocity of modern technology. The visual narrative focuses on "enlightenment through data," utilizing deep, immersive backgrounds that suggest infinite potential, contrasted by sharp, glowing interactive elements that guide the user's journey.

The target audience consists of ambitious professionals and students seeking a premium, results-oriented learning environment. The UI should evoke a sense of **prestige, technological edge, and focused clarity**. To achieve this, the system blends **Glassmorphism** (for data overlays and secondary cards) with **Corporate Modern** layouts, emphasizing 3D depth and high-fidelity lighting effects.

## Colors

The palette is anchored in a multi-layered dark mode. 

- **Primary & Neutral:** A foundation of deep navy (#002B5B) and "Midnight" (#0A192F) provides the serious, high-tech backdrop. 
- **Secondary:** "Vibrant Gold" (#FFC107) is used exclusively for primary actions, high-level achievements, and critical emphasis, ensuring high legibility against dark backgrounds.
- **Tertiary & Accent:** "Royal Blue" (#0056B3) and "Cyan Glow" (#4CC9F0) are utilized for interactive states, progress indicators, and decorative 3D lighting effects.

Surfaces should primarily use semi-transparent dark fills with subtle blue tints to maintain the "glass-in-space" depth.

## Typography

The typography system relies on a high-contrast hierarchy to drive technical authority.

- **Headlines:** Uses **Hanken Grotesk** for its sharp, contemporary geometry. Display text should utilize "All Caps" for secondary headlines to reinforce the professional tone.
- **Body:** **Inter** ensures maximum readability across dense educational content and course descriptions.
- **Data & Metadata:** **JetBrains Mono** is used for "technical" labels, statistics, and instructional tags to lean into the high-tech narrative.

Text on dark surfaces should primarily use an "Off-White" (#E2E8F0) to reduce eye strain, while the Gold accent font is reserved for primary headers and calls to action.

## Layout & Spacing

The design system utilizes a **Fluid Grid** model with strict 8px increments. 

- **Desktop:** A 12-column grid with a wide 24px gutter to allow 3D assets to "breathe" between content blocks. Sections are separated by large 80px gaps to create a premium, uncrowded feel.
- **Mobile:** Transition to a 4-column grid. Large display typography should scale significantly to maintain hierarchy without overflowing the viewport.
- **Layering:** Content should be structured in "depth blocks"—primary information sits on elevated glass cards, while decorative 3D elements and background data patterns exist on lower Z-index planes.

## Elevation & Depth

Hierarchy is established through **Luminous Depth**. 

1. **Background Layer:** Deep navy gradient with a subtle grid pattern and "bokeh" light orbs.
2. **Surface Layer:** Semi-transparent "Glass" cards (80% opacity) with a 1px inner border of #FFFFFF20 to simulate light catching the edge of the pane.
3. **Interactive Layer:** Elements like primary buttons and active tabs feature an outer "Bloom" or glow effect using the accent cyan or gold, suggesting they are light sources.
4. **Content Layer:** Text and 3D assets sit at the highest elevation, casting soft, diffused shadows onto the glass layers below.

## Shapes

The shape language is **Precision-Rounded**. 

The system uses a standard `0.5rem` (8px) radius for most UI components (cards, inputs, secondary buttons). This provides a professional balance—soft enough to feel modern, but sharp enough to remain "corporate." 

**Exceptions:** 
- **Pill Shapes:** Used for status chips (e.g., "Live Class," "New") and the "Enquiry" primary CTA to make them distinct from the structural grid.
- **Icon Enclosures:** Circular containers are used for feature icons to create a focal point within the glass cards.

## Components

### Buttons
- **Primary:** Solid Gold (#FFC107) with black text. Features a subtle outer glow on hover. Pill-shaped.
- **Secondary (Ghost):** Transparent background with a 1px white or cyan border. Becomes a solid blue tint on hover.

### Cards
- **Feature Cards:** Dark blue translucent background with a `backdrop-filter: blur(12px)`. Features a 1px top-left border highlight.
- **Course Cards:** Larger radius, containing a high-quality 3D rendered header image and clear price/rating metadata in monospaced font.

### Inputs & Selection
- **Form Fields:** Deep navy fill with a Cyan (#4CC9F0) focus border. Labels use monospaced typography for a "data-entry" feel.
- **Checkboxes:** Square with a 2px radius; when checked, they glow with the secondary accent color.

### 3D Assets
- All imagery should be high-fidelity 3D renders with realistic materials (glass, matte plastic, emissive lights). Assets should be positioned to break the "grid" slightly, overlapping card edges to enhance the sense of depth.