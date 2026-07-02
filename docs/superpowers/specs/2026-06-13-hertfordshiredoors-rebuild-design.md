# Hertfordshire Doors — Prototype Update (Remove Jo, Door Designer CTA, SEO)

**Date:** 2026-06-13
**Author:** Daniel (daniel@dreamfree.co.uk) + Claude
**Status:** Approved — implementing

## Context

Existing HTML/CSS/JS prototype for the Hertfordshire Doors rebuild. Ownership is
changing: the "Jo" persona must be removed from all customer-facing marketing. The
live site earns meaningful traffic and enquiries, so URLs, page set, and images must
be preserved. GSC baseline (`2026-06-12-gsc-baseline.json`) shows large untapped
SEO headroom.

`raw/` is the original WordPress/Thrive export kept as reference — **do not edit**.
The live prototype is the folder-based build: `index.html`, `about/`, `contact-us/`,
`locations/`, `brochures/`, `gallery/`, `privacy-policy/`, `thank-you/`, the 7 location
folders, `css/styles.css`, `js/includes.js`, `js/main.js`.

## Decisions

- **Jo removal scope:** whole site (every page + shared header/footer/modal).
- **Testimonials naming Jo-Anna:** genericise to "the team at Hertfordshire Doors".
- **SEO positioning:** broaden from "front doors" to composite & external doors —
  front, back, french, patio, bifold — across Hertfordshire / Hemel Hempstead.
  Composite front doors remain the hero.
- **Primary CTA:** Door Designer (`https://bmapprocaldoorportalretail.azurewebsites.net/BrandedDoorDesigner.aspx?Code=Hertfordshiredoors`).
- **Secondary CTA:** keep a simplified enquiry path (existing modal/contact form,
  de-Jo'd) — placeholder for the future multi-step enquiry form.
- **Approach:** surgical swap. Keep all URLs/pages/images; swap CTAs, rewrite persona
  copy, fix NAP, targeted on-page SEO + JSON-LD. No layout teardown, no new URLs
  (door-type landing pages deferred to a phase 2).

## New business details (NAP)

- **Phone:** `07786556885` — display `07786 556885`, link `tel:07786556885`.
- **Address:** `22b Hyde Lane, Bovingdon, Hertfordshire, HP3 0EG`.
- **Email:** `hello@hertfordshiredoors.co.uk` (replaces `jo@`).
- Bovingdon is in the HP3 (Hemel Hempstead) postcode area — existing "hemel hempstead"
  local equity stays relevant.

## SEO targets (from GSC baseline)

High-impression / low-click terms to capture via titles, metas, H1/H2, schema:
`composite doors hertfordshire` (288 imp, pos 8.9), `front doors hemel hempstead`
(218, pos 5.2), `doors hemel hempstead` (193, pos 6.3), `composite doors hemel
hempstead` (156, pos 14.5), `front doors hertfordshire` (117, pos 14.7),
`french doors hemel hempstead` (141, pos 1.9). Homepage avg position ~20 on 8.4k
impressions = primary CTR lever (title + meta).

## Changes by file

### `js/includes.js` (shared header/footer/modal — every page)
- Header phone: `Call Jo direct on 01442 913 469` → `Call us on 07786 556885`.
- Nav: `Book a Free Call` (modal) → `Design Your Door` (Door Designer). Keep Contact.
- Footer address → new address; footer phone → new phone; email → `hello@`.
- Modal: title `When is a good time to talk?` → `Request a callback`;
  button `Book a Free Call with Jo` → `Request a callback`.

### `index.html` (homepage)
- Title → `Composite Front Doors Hertfordshire | Supplied & Fitted | Hertfordshire Doors`.
- Meta description rewritten (no Jo; composite/front/Hemel Hempstead/Hertfordshire; supply & fit).
- H1 → `Composite front doors you'll be proud of`; sub-copy names front/back/french/patio
  across Hertfordshire & Hemel Hempstead.
- Hero CTAs: primary `Design Your Door` (designer), secondary `Request a Quote` (modal).
- "Meet your guide / Jo" section → company-as-guide ("Why Hertfordshire homeowners
  choose us"); remove Jo photo; keep stats.
- Testimonials: `Jo-Anna`/`Jo` → `the team at Hertfordshire Doors`.
- 3-step plan: `Talk to Jo` → `Design your door` / `Free survey & quote` / `Expert fitting`.
- Final CTA + contact form de-Jo'd; phone updated.
- Add `LocalBusiness` JSON-LD with new NAP, geo, Checkatrade rating.

### Other pages
- `about/`: replace "Meet Jo" bio + photo with company story; title/meta de-Jo'd; CTA swap.
- `contact-us/`: NAP + `hello@` email; meta "Call Jo direct" fixed; CTA swap.
- `locations/`: CTA swap.
- 7 location pages: genericise Jo mentions in body; CTA swap; preserve location SEO.
- `brochures/`, `gallery/`, `thank-you/`, `privacy-policy/`: CTA/phone swaps where present.

### `css/styles.css`
- Keep/repurpose `.designer-cta`. Unused `.jo-image` rules left harmless. No teardown.

## Out of scope (phase 2)
- New door-type landing pages (back/french/patio/bifold).
- Multi-step enquiry form build.
- Door Designer UI itself.
