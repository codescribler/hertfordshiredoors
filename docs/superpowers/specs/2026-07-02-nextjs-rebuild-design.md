# Hertfordshire Doors — Next.js Rebuild (WordPress Replacement)

**Date:** 2026-07-02
**Author:** Daniel (daniel@dreamfree.co.uk) + Claude
**Status:** Approved — awaiting implementation plan

## Goal

Replace the live WordPress site at `https://hertfordshiredoors.co.uk` with a
Next.js site on Vercel backed by Convex. The live site earns real traffic and
enquiries, so launch must preserve every URL and its content. The driver for
the rebuild is a step-change in SEO performance and conversion rate, with the
`home-redesign.html` cinematic design as the sitewide design language.

## Decisions (from brainstorming, 2026-07-02)

- **Architecture:** static-first hybrid (Approach A). All pages are
  server-rendered/static HTML. Page copy lives in typed TS content files in the
  repo. Convex stores enquiries and doors/gallery data, fetched server-side
  with ISR.
- **Convex scope at launch:** `enquiries` + `doors` + `galleryItems` tables.
  No CMS for page copy.
- **Lead alerts:** every enquiry emails `hello@hertfordshiredoors.co.uk` via
  Resend from a Convex action; the enquiry row is saved first so a mail
  failure never loses a lead.
- **Launch scope:** parity + on-page SEO. Exactly the 15 existing URLs with
  existing (de-Jo'd prototype) copy carried into the new design, plus a new
  `/door-designer/` page. Titles/metas/schema/internal links are optimised per
  `docs/seo/seo-findings-and-ideas.md`. Door-type landing pages, location-page
  content rebuilds and the multi-step enquiry form are post-launch follow-ups.
- **Door designer:** Daniel has a custom designer built as a WordPress plugin;
  he will port the code into this project before launch. `/door-designer/` is
  an empty styled shell page at build time. Sitewide "Design your door" CTAs
  point to `/door-designer/` (no longer the external Azure tool).
- **Analytics:** GA4 (linked to Search Console) with custom events
  `door_designer_click` and `quote_submit`, plus Vercel Analytics and Speed
  Insights.

## Stack

- Next.js, latest stable, App Router, TypeScript
- Tailwind CSS v4 (design tokens via `@theme`)
- Convex (database + mutations/actions)
- Resend (transactional email)
- `next/font` for Fraunces + Outfit (self-hosted; no external font request)
- Vercel hosting; GitHub repo (via `gh`), no co-authored lines on commits

## Repo structure

The current folder becomes the Next.js app. The existing prototype is archived.

```
hertfordshiredoors/
├── app/                  # routes (one folder per URL)
├── components/           # Nav, Footer, Hero, DoorRail, QuoteForm, ...
├── content/              # typed TS content per page (copy, metas, schema data)
├── convex/               # schema.ts, enquiries.ts, doors.ts, gallery.ts
├── lib/                  # JSON-LD builders, constants (NAP, designer URL), utils
├── public/images/        # moved from /images — public URLs preserved
├── public/pdfs/          # brochure PDFs — URLs preserved
├── docs/                 # specs + SEO docs (unchanged)
└── archive/              # old prototype: index.html, page folders, css/, js/,
                          #   home-redesign.html, raw/ — reference only, not served
```

## Pages & routing

16 routes, exact URL parity with the live site. Live URL format is
**non-www with trailing slashes** (verified against WordPress canonicals), so
`trailingSlash: true` in `next.config.ts`; `www` → apex 308 redirect at the
Vercel domain level.

| Route | Notes |
|---|---|
| `/` | Faithful port of `home-redesign.html` |
| `/about/` | Existing copy, new design |
| `/contact-us/` | Existing copy, quote form, NAP, map |
| `/locations/` | Hub linking the 7 town pages |
| `/gallery/` | Server-rendered from Convex `galleryItems` |
| `/brochures/` | Existing PDFs preserved |
| `/privacy-policy/` | Existing copy |
| `/thank-you/` | Form destination; `noindex` |
| `/composite-front-doors-aylesbury/` | Existing copy, new design |
| `/composite-front-doors-bovingdon/` | " |
| `/composite-front-doors-hempstead/` | " |
| `/composite-front-doors-st-albans/` | " |
| `/composite-front-doors-tring/` | " |
| `/front-doors-replacement-berkhamsted/` | " |
| `/front-doors-watford/` | " |
| `/door-designer/` | NEW — empty styled shell awaiting the ported designer |

Content source is the **de-Jo'd prototype folders** (e.g. `about/index.html`),
not the raw WordPress export. NAP everywhere: 07786 556885 ·
22b Hyde Lane, Bovingdon, Hertfordshire, HP3 0EG ·
hello@hertfordshiredoors.co.uk.

## SEO plumbing

- Per-page `metadata`: title, description, canonical, OG image. Titles follow
  the page→intent map (SEO doc I2): homepage owns
  "composite doors hertfordshire / hemel hempstead"; each town page owns
  "{product} {town}".
- JSON-LD from a single source of truth in `lib/`: `LocalBusiness`
  (HomeAndConstructionBusiness) sitewide, `BreadcrumbList` on inner pages,
  `ImageGallery`/`ItemList` on gallery, `AggregateRating` from Checkatrade.
- `sitemap.ts` + `robots.ts` generated from the route list; submit in GSC at
  cutover.
- Visible breadcrumbs on inner pages (SEO doc I8); internal links
  homepage → locations → towns.
- Images via `next/image` (explicit dimensions → no CLS, AVIF/WebP,
  lazy-loading), descriptive alt text carried over.
- Custom 404 page in the site design.

## Design system & components

`home-redesign.html` becomes the sitewide language, translated to Tailwind v4
`@theme` tokens: ink-black canvas, champagne-brass accent, warm paper/cream
text tones, film-grain overlay, Fraunces display + Outfit body.
Reveal-on-scroll via a small IntersectionObserver hook honouring
`prefers-reduced-motion`.

- **Shared:** `Nav` (sticky, shrink-on-scroll, mobile full-screen burger menu),
  `Footer`, `Eyebrow`/`SectionTitle`, `Button` (brass/ghost), `RevealOnScroll`,
  `QuoteForm`, `DesignerCta`, `PageHero` (compact dark hero + breadcrumbs for
  inner pages).
- **Homepage sections:** Ken Burns hero, brand marquee, draggable door rail
  (Convex-fed), editorial "why us" split, values grid, 3-step process,
  testimonials, designer CTA, quote section.
- **Responsive:** mobile-first; verified at ~375px, 768px, ~1280px (small
  laptop), 1440px+. Mobile is the priority (GSC: mobile drives most clicks).
  Door rail is native swipe-scroll on touch.

## Convex data flow

Tables:

- `enquiries` — name, phone, email, message, sourcePage, createdAt, status
  (`new` / `contacted` / `closed`)
- `doors` — name, tag, image path, alt, order, featured (homepage rail)
- `galleryItems` — image path, alt, caption, optional town + doorType, order
  (gallery now; town-page photos later, SEO doc I4)

Flows:

- **Enquiry:** form → Convex mutation (server-validated, honeypot +
  rate-limit) → row saved → scheduled action emails hello@ via Resend (retry
  via Convex scheduler) → redirect `/thank-you/` → GA4 `quote_submit`.
- **Reads:** gallery + door rail fetched server-side at build with ISR
  (hourly revalidate) — flat HTML for crawlers; Convex edits appear without a
  redeploy. A seed script populates both tables from the current images.

## Error handling

- Quote form keeps typed input on failure and shows an inline error with the
  phone number as fallback; NAP is always visible beside the form.
- Convex unreachable at build → build fails loudly (never ship an empty
  gallery); at runtime ISR serves the last good page.
- Resend failure → enquiry already persisted; action retries.

## Testing & launch

- Playwright smoke: all 16 URLs return 200 with correct title, canonical, H1,
  JSON-LD; form happy path against dev Convex.
- URL parity check against the live site's sitemap — nothing may 404 at
  cutover.
- Lighthouse mobile on homepage, one town page, gallery; Rich Results test on
  JSON-LD; manual responsive pass at the four breakpoints.
- **Cutover:** Vercel preview → Daniel reviews → designer ported in → add
  domain, switch DNS (keep WordPress hosting until verified) → submit sitemap
  in GSC → monitor F1 CTR terms and coverage.

## Out of scope (post-launch backlog)

Door-type landing pages (french/back/patio/bifold), location-page content
rebuilds, multi-step enquiry form, the door designer implementation itself
(ported by Daniel), Google Business Profile update (off-site), windows
demand decision (SEO doc I13).
