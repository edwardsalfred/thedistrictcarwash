# Phase 1 — Client Brand Snapshot

## Brand Snapshot
- **Company:** The District Hand Car Wash
- **Primary Color:** `#64AAB9` (soft seafoam teal)
- **Secondary Color:** `#336372` (deep teal)
- **Accent Color:** `#f6f4ef` (warm cream)
- **Ink:** `#0e1f24` (near-black with teal undertone)
- **Fonts:** Manrope (display / headings) / Inter (body)
- **Tone:** Warm, confident, neighborhood-premium. Hand-craft over conveyor-belt convenience.
- **Core Message:** Hand-detailed shine, neighborhood pride. Premium hand wash + detail that treats every car like it's their own.

## Identity Origin

The District Hand Car Wash is a new Houston, TX hand car wash + detail studio. Brand work to date:

- Existing React/Vite site was built earlier today (2026-06-22) from a Facebook brand reference.
- Real logo asset is in `public/logo-removebg-preview.png` (291×87, transparent PNG, ~30KB) — used in nav + footer.
- Client portfolio photography is real, self-hosted in `public/`: `bmw.webp`, `bmwingarage.webp`, `insidecar.webp`, `insidecar2.webp`, `insidecar3.webp`, `workerscleaningcar.webp`.
- Hero background uses one of the real photos already.

## Contact / Logistics (from `src/brand.ts`)

| Field | Value | Status |
|---|---|---|
| Phone | (713) 555-0118 | **PLACEHOLDER — 555 number; client must supply real** |
| Email | hello@thedistrictcarwash.com | Likely placeholder — confirm with client |
| Address line 1 | Houston, TX | **Street address unknown — "Address coming soon"** |
| Hours | Mon–Sat 8a–7p, Sun 9a–5p | Confirm with client |
| Facebook | facebook.com/people/The-District-Car-Wash/61588415404246 | Confirmed live; minimal content scraped |
| Instagram | instagram.com/thedistrictcarwash | Confirmed link; content not server-scrapeable |

> Both social platforms blocked server-side scraping during this build. The IG/FB pages exist but their content can't be read programmatically. **Action needed from client: street address, real phone, real email — or confirm placeholders are intentional for soft-launch.**

## Tone of Voice (analysed from existing site copy + tagline)

- Confident but not corporate. "Hand-detailed shine. Neighborhood pride."
- Craft-forward: "We treat every vehicle like it's our own — meticulous, fast, and finished to a mirror shine." (Note: em-dash in current `brand.ts` description; will rewrite during Phase 5 per Gotcha #6.)
- Local + premium. Not chain-feel. Plays opposite to drive-through conveyor-belt washes.

## Design DNA Already Locked In

- **Teal-first palette.** Seafoam to deep teal range across UI, with warm cream background. Reads "fresh water, clean car" without being cliché car-wash blue.
- **Manrope + Inter pairing.** Modern sans, friendly geometry, premium without feeling luxury-cold.
- **Real photography only.** No stock. Client supplied 6 working photos.
- **Bubble + shine animations** in `index.css` (drive, shine sweep, floating bubbles) for category-native motion that won't feel generic.

## Site Architecture As-Built

Single-page React app (`src/App.tsx`):
1. `<Nav />` — sticky, dual-mode (transparent over hero, frosted on scroll)
2. `<Hero />` — real photo background, headline + CTAs
3. `<Services />` — 6 service cards
4. `<Process />` — how the hand wash works step-by-step
5. `<Pricing />` — pricing tiers
6. `<Gallery />` — real client photos
7. `<Location />` — map / neighborhood
8. `<Contact />` — form / phone / email
9. `<Footer />` — social, hours, Chatbot Boy AI credit (already present)

## What's Already Strong
- Real assets (logo + photos).
- Coherent teal-cream-ink palette with proper Tailwind v4 `@theme` tokens.
- Section architecture matches the conversion order a car wash visitor expects.
- Category-native animations (shine sweep + bubbles) feel branded, not template-ish.

## What Needs Validation Against Competitors
- Pricing strategy (tiers, anchor price, what's bundled)
- Service taxonomy (express vs full vs detail packages)
- Headline formula vs. what top Houston operators use
- Social proof (reviews, photos, owner story)
- Conversion path (call vs. book online vs. walk-in)
- Mobile UX — Houston has a high mobile-first search share for "car wash near me"

This goes into Phase 2 next.
