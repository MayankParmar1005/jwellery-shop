# Design Brief — GUJARAT GOLD

## Direction
Luxury black & gold jewellery showroom — warm white galleries broken by premium black sections, metallic gold accents, glassmorphism cards.

## Tone
Elegant, trustworthy, premium, internationally refined. Quiet confidence over loud display.

## Differentiation
Editorial magazine pacing with gold-gradient typography sweeps and floating glassmorphism collection cards over black premium bands — a showroom, not a shop.

## Color Palette

| Token        | Hex       | OKLCH (L C H)       | Use                          |
|--------------|-----------|----------------------|------------------------------|
| background   | #FAFAFA   | 0.98 0.002 95        | Warm white showroom floor    |
| foreground   | #333333   | 0.28 0.005 50        | Body text                    |
| primary      | #C9A227   | 0.74 0.16 85         | Metallic gold accents/CTA    |
| secondary    | #111111   | 0.16 0.005 50        | Premium black sections       |
| accent       | #F5E6C8   | 0.92 0.05 90         | Pale gold highlights          |
| card         | #FFFFFF   | 1.0 0 0              | White cards on white         |
| gradient-gold | —        | 135deg 0.74→0.82     | Buttons, text sweeps, borders|

## Typography
- Display: Fraunces (bundled) — serif, optical sizing, luxury headings.
- Body: General Sans (bundled) — clean modern sans for paragraphs/UI.
- Note: user requested Poppins/Playfair Display; bundled fonts substituted per platform rules.
- Scale: hero 4.5rem / h2 3rem / h3 2rem / body 1rem / small 0.875rem.

## Elevation
- soft: 0 4px 24px rgba(17,17,17,0.08) — cards, hover lifts.
- elevated: 0 12px 40px rgba(17,17,17,0.12) — hero cards, modals.
- glass: blur(12px) + 70% white + 20% gold border.

## Structural Zones

| Zone        | Surface                              | Treatment                          |
|-------------|--------------------------------------|------------------------------------|
| Header      | bg-card + border-b                   | Sticky, glass on scroll, gold logo|
| Hero        | bg-background                         | Oversized display, gold gradient  |
| Premium     | bg-secondary (black)                 | Glass cards float over black      |
| Collections | bg-background / bg-muted alternating | Card grid, soft-shadow            |
| Footer      | bg-secondary + border-t gold          | Black, gold dividers, WhatsApp    |

## Spacing
Mobile-first. Section padding 6rem md:8rem. Card gap 1.5rem. Generous whitespace between sections.

## Component Patterns
- Gold-gradient buttons (rounded-full, soft-shadow, hover elevate).
- Glassmorphism collection cards over black bands.
- "Price on Request" labels (no numeric prices).
- Thin gold dividers (1px, primary/40).
- Rounded corners 1rem default, full for pills/buttons.

## Motion
- fade-up on scroll-in (0.6s cubic-bezier).
- float on hero jewellery imagery (6s ease-in-out).
- shimmer on gold-gradient buttons (2.5s linear).
- transition-smooth (0.3s) on all interactive elements.

## Constraints
- No product detail pages with filtering (doNotBuild).
- No admin dashboard (doNotBuild).
- No raw hex in components — tokens only.
- WhatsApp button uses placeholder +91 98XXX XXXXX (commented to replace).
- Showroom photos use AI-generated placeholders with labeled asset paths.

## Signature Detail
Gold-gradient text sweep on the "GUJARAT GOLD" wordmark + floating glassmorphism collection card over a premium black band — the showroom moment.
