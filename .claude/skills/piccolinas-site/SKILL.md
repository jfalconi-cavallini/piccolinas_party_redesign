---
name: piccolinas-site
description: Context and conventions for the Piccolinas Party Decoration & Rental website (Next.js). Load this when working on this project to pick up prior decisions, section structure, and the admin/Supabase setup.
---

# Piccolinas Party website

Merced, CA event-design and party-rental business. Est. 2005. Single-page marketing site
with an inquiry form, browse-only shop (no checkout) and a Supabase-backed admin.

## Design (Dec 2026 redesign)
- Light editorial theme: ivory `#faf6f0`, paper `#f3ece3`, blush `#efdfd8`, ink `#2a2320`,
  gold `#a8834f`. Tokens at the top of `app/globals.css`.
- Type: Cormorant Garamond (display, italic accents in gold) + Jost (body, tracked
  uppercase labels), self-hosted via `@fontsource`. Do not reintroduce Google Fonts links.
- Plain CSS classes in `app/globals.css` (no Tailwind usage, no inline style objects for
  layout). Scroll reveal via `components/Reveal.tsx` + `hooks/useReveal.ts`.
- Monogram favicon: gold italic "P" + sparkle on ink, generated from the Cormorant glyph.

## Structure
Nav → Hero → Marquee → Story (+timeline) → Services → Process → Rentals → Portfolio
(Gallery) → Shop → Testimonials → Banner (CTA) → Contact → Footer.
All copy/content in `lib/content.ts`; editorial image URLs in `lib/media.ts`.

## Content rules
- Founded **2005**; "20+ years", "500+ events".
- Shop has **no prices** ("Pricing on inquiry"); every item links to #contact.
- Portfolio shows only **real** event photos. Generated (Higgsfield) images are used only
  for editorial/mood slots: hero, service cards, rentals, banner, story.
- Rentals offered: tables, chairs, tents & canopies, patio heaters, beverage coolers.
  Don't add rental items the business hasn't listed.

## Data
- Supabase tables: `gallery_images`, `services`, `shop_items`, `testimonials`
  (`supabase/schema.sql`). Public page reads `gallery_images` and active `shop_items`,
  falling back to local photos when empty or unconfigured.
- Admin at `/admin`, guarded by `proxy.ts` (Supabase auth).
- Inquiry form: EmailJS client-side (env overrides available).

## Images
Generated images load from the Higgsfield CDN until `npm run localize-images` copies them
into `public/images/site/` and flips `USE_LOCAL` in `lib/media.ts`.
`NEXT_PUBLIC_OFFLINE_PREVIEW=1` swaps them for real photos (offline layout checks only).
