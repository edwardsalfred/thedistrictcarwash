# Phase 3 — Website Build Brief

**Project:** The District Hand Car Wash — site refinement
**Date:** 2026-06-22
**Status:** Awaiting approval before code changes

This brief takes the competitor findings and turns them into concrete edits to the existing React/Vite site. Nothing here changes the tech stack — the site stays Vite + React + Tailwind v4. This is positioning, copy, structure, and motion polish.

---

## Design Direction

### Palette (keep + refine)
- **Primary:** `#64aab9` seafoam teal — already locked in.
- **Deep accent:** `#336372` for headline emphasis, CTAs, dark sections.
- **Surface:** `#f6f4ef` cream — already locked in.
- **Ink:** `#0e1f24` near-black with teal undertone.
- **No change recommended.** This palette is the strongest differentiator vs. dark-luxury and monochrome competitors. Don't dilute.

### Typography (keep)
- **Display:** Manrope. **Body:** Inter. Already loaded; already correct.

### Photography style
- Lean into the real client photos already in `public/`. They beat any stock.
- Add **before/after framing** to the gallery — same car, two states. Even one pair is enough to set a tone the competitors don't have.
- Add a **"while you wait" mood image** if/when client supplies a lounge shot. Until then, the existing photos cover it.

### Animation recommendations
- Keep the bubble + shine + drive animations in `index.css` — they're category-native and no competitor has them.
- Add a **scroll-triggered reveal** on each section as it enters the viewport, with a 3s fallback per Gotcha #11 so nothing stays invisible.
- Hover lift on service cards and pricing cards.
- No parallax video on hero — too heavy for Houston's mobile-first traffic.

### What to AVOID (lessons from competitors)
- "Book Now" 7+ times like Mango. Use it once in nav, once at hero, once at the end. Confidence over saturation.
- Generic award/badge stack without backing. Don't add "Best of Houston 2026" until earned.
- Suspicious round vanity numbers ("7K+ cars washed"). Stay specific or stay silent.
- Hidden pricing. Eagle hides; we won't.

---

## Site Architecture (refining the existing single-page layout)

Current sections (in order, from `App.tsx`):
1. Nav
2. Hero
3. Services
4. Process
5. Pricing
6. Gallery
7. Location
8. Contact
9. Footer

### Recommended changes

| Section | Change | Reason |
|---|---|---|
| Nav | Add "Membership" link (anchor or "Coming soon" modal) | Patterns of top 10% — recurring revenue signal |
| Hero | Tighten headline to a specific promise (3 options below); replace placeholder phone | First impression is generic right now |
| Services | Keep 6 cards; rewrite copy to be specific not superlative | "Best service" → "Two-bucket hand wash, microfiber dry, tire dressing" |
| Process | Add explicit step count (5 steps) and time estimate per step | Wash Houston-style specificity |
| Pricing | Already strong; add a "Most popular" badge to the middle tier | Anchor + default tier pattern |
| **NEW: While You Wait** | Insert between Process and Pricing | Hospitality differentiator |
| Gallery | Frame at least one image as before/after | Zero competitors do this — easy win |
| **NEW: Owner story** | Insert between Gallery and Location, or before Contact | Zero competitors have a founder photo + paragraph |
| Location | Keep; add neighborhood claim ("Serving [neighborhood] Houston") | Eagle owns Heights, Royal owns Montrose — pick ours |
| Contact | Keep form; **swap placeholder phone/email** | Currently `(713) 555-0118` |
| Footer | Already has Chatbot Boy AI credit ✓ | Per memory, already done |

### Navigation
- Sticky, transparent over hero → frosted on scroll (already built).
- Add Membership anchor.
- Mobile hamburger drawer must work per Gotcha #1.

---

## Content Framework

### Headline options (pick one)
1. **"Hand-detailed shine. Neighborhood pride."** (current — fine, but generic)
2. **"Houston's hand wash, washed by hand."** (specific, owns the method)
3. **"The two-bucket hand wash for Houston cars."** (specificity wins; matches Wash Houston's playbook on their turf)

Recommend **#3** as primary. **#1** stays as the page meta description.

### Value proposition structure (per section)
- **Hero:** Headline + one-line benefit + 2 CTAs (Book / See pricing). No more.
- **Services:** Name the action, not the outcome. "Hand wash + microfiber dry" beats "Premium clean."
- **Process:** Numbered steps. Time per step. Names of products if branded (Meguiar's, Chemical Guys, etc.).
- **While You Wait:** What the customer experiences. Coffee, WiFi, lounge, window-view — whatever's real.
- **Pricing:** 3 tiers visible. Middle = default with "Most popular" badge. Top = anchor.
- **Owner Story:** 2 sentences. Name. Neighborhood. Why started this.

### Section-by-section copy direction
| Section | Current | New direction |
|---|---|---|
| Hero | (placeholder vibes) | Specific method + Houston-anchor + Book/See Prices |
| Services | Generic | Action-named ("Hand wash + microfiber dry") + tire dressing/interior vacuum/etc. |
| Process | (likely steps) | "5 steps, 30 minutes. Here's exactly what happens." |
| While You Wait | new | "Coffee. WiFi. A real chair. You can watch the wash from the lounge." (or what's true) |
| Pricing | Tiers | 3 tiers, middle = Most popular, starting prices visible |
| Owner | new | "I'm [name]. I started The District because Houston deserves a hand wash that treats your car like it's mine." |
| Contact | Form | Keep; swap placeholders |

### SEO keyword targets
- Primary: `hand car wash houston`, `[neighborhood] car wash`, `car detailing houston`
- Long-tail: `two-bucket hand wash houston`, `premium car detail [neighborhood]`, `ceramic coating houston tx`
- Meta title format: `The District Hand Car Wash | Houston, TX` (pipe, never em-dash)
- Meta description: Use tagline + neighborhood + phone

---

## Conversion Playbook

### Primary conversion goal
**Bookings** (online form submission or phone call within 30 days of first visit). Same as competitors but with a tighter funnel.

### Funnel
1. Visitor lands on hero → sees specific headline + price anchor.
2. Scrolls through services → confirms scope.
3. Sees process → confidence in method.
4. Sees while-you-wait → emotional comfort.
5. Sees pricing tiers → self-selects.
6. Sees gallery → visual proof.
7. Sees owner → human trust.
8. Sees location → "yes, near me."
9. Books via contact form or calls.

### Social proof plan (staged)
- **Soft launch (now):** Owner story. Real photos. "Now serving Houston."
- **30 days:** First Google reviews → embed top quote on homepage.
- **90 days:** "X-star on Google" with verified review count.
- **6 months:** Memberships hook ready to ship.

### Trust signals checklist
- [ ] Real phone number (replace `555-0118`)
- [ ] Real email
- [ ] Street address (or "Address coming soon — call to confirm")
- [ ] Owner name + photo
- [ ] Hours (confirmed with client)
- [ ] Social links (already present)
- [ ] Schema markup (LocalBusiness type)
- [ ] Google Business Profile claimed and linked

---

## What changes in code (Phase 5 scope)

Concrete edits I'll make on approval:

1. **`src/brand.ts`** — Add membership flag, owner field, update placeholders if client provides.
2. **`src/sections/Hero.tsx`** — Headline swap, CTA pair, em-dash audit.
3. **`src/sections/Services.tsx`** — Rewrite to action-named, specific copy.
4. **`src/sections/Process.tsx`** — Add explicit step count + time per step.
5. **`src/sections/Pricing.tsx`** — Add "Most popular" badge on middle tier.
6. **`src/sections/Gallery.tsx`** — Add a before/after caption frame on one tile.
7. **NEW `src/sections/WhileYouWait.tsx`** — Hospitality section.
8. **NEW `src/sections/Owner.tsx`** — Founder paragraph + photo placeholder.
9. **`src/sections/Nav.tsx`** — Add Membership link.
10. **`src/sections/Footer.tsx`** — Confirm Chatbot Boy AI credit visible.
11. **`index.html`** — Meta title pipe separator, OG tags, no em-dashes.
12. **`src/App.tsx`** — Wire new sections into page order.
13. **`public/competitive-analysis.html`** — Already shipped (Phase 3 ✓).
14. **`public/robots.txt`** — Already shipped (Phase 3 ✓).
15. **Em-dash grep** before declaring done.

---

## HARD STOP — Approval Checkpoint

This brief is the blueprint. Before I touch any of the section files in Phase 5, I need a green light on:

1. **Headline choice.** Stay with #1, or switch to #3 ("The two-bucket hand wash for Houston cars.")?
2. **New sections.** OK to add While-You-Wait and Owner sections, or hold those?
3. **Membership in nav.** Add as "Coming soon" placeholder, or hold until ready?
4. **Placeholder phone/email/address.** Do you have the real values to swap in, or should I leave the placeholders with a note for the client to fill?
5. **Neighborhood.** Which Houston neighborhood does The District claim? (Heights, Montrose, Galleria, Sugar Land, Bellaire, EaDo, Midtown, etc.) — this anchors the SEO and Location section copy.

**Ready to build?**
