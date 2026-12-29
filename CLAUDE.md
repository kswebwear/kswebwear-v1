# KS Web & Wear V1 - Design Decisions & Guidelines

## Knowledge Base
Path: ~/second-brain/wiki
At session start:
1. Read wiki/hot.md
2. Read wiki/index.md  
3. Pull relevant domain pages before asking me for context
My decisions, patterns, bugs solved, and preferences are there.

## Business Rules (V1 Locked)

- **Minimum order**: 2 shirts per order. Mix sizes allowed. Best value from 3+.
- **Pricing (single-side)**: 2 shirts $28/ea, 3–9 shirts $26/ea, 10+ message for pricing.
- **Pricing (double-side)**: 2 shirts $35/ea, 3–9 shirts $32/ea, 10+ message for pricing.
- **Turnaround**: 2–4 business days.
- **Pickup**: Tallawong, NSW 2762. Delivery for larger orders only.
- **Same-day**: Only for selected pre-printed designs.
- **Own shirts**: We print on our supplied shirts only.
- **Design help**: Basic layout assistance only. Final artwork required.

## Target Audiences (No Gym Claims)

1. Events & Celebrations - birthdays, family gatherings, vacations, Christmas parties
2. Small Businesses - staff uniforms, logo tees, event merch, seasonal shirts
3. Group & Team Orders - matching tees for teams, trips, special occasions

## Content Rules

- No "no minimum" messaging anywhere
- No gym/PT-specific claims unless verified
- No fabricated testimonials
- No placeholder/stock images - use real work only or gradient placeholders with captions
- No exaggerated experience claims
- Keep messaging honest, local, and clear

## Technical Decisions

- Static site (SSG) - no backend, no database
- All leads via WhatsApp - no server-side form processing
- Fonts self-hosted via next/font/google (no external @import)
- CSP: no unsafe-eval, no data:/blob: in img-src, self-hosted fonts only
- HSTS enabled
- Dark theme (29 Dec 2026): `html[data-theme="dark"]` in `src/styles/tokens.css`, switched by `ThemeToggle` in the header, saved as `ks-theme` in localStorage. Light is the default. In dark the whole page is one background: fog and band sections take the paper colour, so give them `dark:border-y dark:border-ks-line`. `ink` and `paper` flip with the theme, so use them only as a pair. For a band that stays dark use `bg-ks-band` + `text-ks-on-band` (hairlines `border-ks-band-line`); white text on the red uses `text-ks-on-band`; red text uses `text-ks-accent-text`, red fills use `bg-ks-accent`
- Form validation: maxLength/minLength on all fields, 5s rate limiting

## Site Structure (Do Not Change)

Superseded 24 Oct 2026 by the design handoff (tokens.css + shared `src/components/ks/`). Homepage order is now: Utility strip → Header → Hero → Pricing (01) → Recent work (02) → How it works (03) → Who we print for (04) → FAQ (05) → CTA band → Footer.

Old order, for reference: Hero → Trust Bar → Who We Serve → Pricing → Process → Portfolio → Instagram CTA → Why Us → CTA
2. No checkout, cart, payment, login, design editor, popups, or animations beyond existing
