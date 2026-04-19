# Design Brief

## Direction

Dark Analytics — premium sports data interface optimized for prediction trust

## Tone

Data-forward dark editorial; charcoal + vibrant cyan delivers authority without generic dark-mode clichés

## Differentiation

Animated probability bars reveal on scroll + outcome-mapped color vocabulary (green=win, amber=draw, red=loss) encoded into every component

## Color Palette

| Token      | OKLCH             | Role                         |
| ---------- | ----------------- | ---------------------------- |
| background | 0.13 0.006 260    | Deep dark charcoal (hued)    |
| foreground | 0.93 0.008 260    | Near-white reading text      |
| card       | 0.17 0.008 260    | Slightly elevated surface    |
| primary    | 0.72 0.2 200      | Cyan — CTAs, highlights      |
| muted      | 0.22 0.008 260    | Section fills, skeleton bg   |
| chart-1    | 0.65 0.22 145     | Win (green)                  |
| chart-2    | 0.68 0.2 65       | Draw (amber)                 |
| chart-3    | 0.62 0.24 25      | Loss (red-orange)            |

## Typography

- Display: Bricolage Grotesque — headings, team names, confidence scores
- Body: General Sans — labels, descriptions, UI copy
- Scale: hero `text-2xl font-display font-bold`, h3 `text-xs uppercase tracking-widest`, label `text-xs font-semibold`, body `text-sm`

## Elevation & Depth

Three surfaces (background < card < popover); subtle dark rgba shadows only

## Structural Zones

| Zone    | Background     | Border         | Notes                                      |
| ------- | -------------- | -------------- | ------------------------------------------ |
| Header  | bg-card        | border-b       | Sticky, shadow-subtle, filter controls     |
| Content | bg-background  | —              | Match grid                                 |
| Footer  | bg-muted/40    | border-t       | Branding + copyright                       |

## Spacing & Rhythm

4px base grid; cards p-4, sections py-6, filter gap-2; dense but not cramped

## Component Patterns

- Buttons: rounded-md, primary=cyan, outline=muted border, hover=opacity shift
- Cards: rounded-lg border-border bg-card, hover lifts with border-primary/40 + shadow-card
- Badges: pill style, sport/status color-coded

## Motion

- Entrance: fade-in-up 0.4s per card, staggered 50ms per index
- Hover: -translate-y-0.5 + shadow-card on cards, 300ms smooth
- Decorative: probability bars animate from 0% on IntersectionObserver

## Constraints

- Never use raw color literals; all via CSS custom properties
- Probability bars strictly use chart-1/2/3 outcome mapping
- No decorative gradients on body text

## Signature Detail

Probability bars animate in on IntersectionObserver trigger with staggered row delay — data reveals itself as user scrolls

