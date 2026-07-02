# Hertfordshire Doors — SEO Findings & Ideas

**Status:** living document — design is ongoing, this guides the next rounds.
**Source:** Google Search Console baseline
`C:\Users\Danny\AutoProspect\mission-control\docs\seo\hertfordshiredoors\baselines\2026-06-12-gsc-baseline.json`
**Window:** current = 2026-05-15 → 2026-06-11 (28 days); 89-day trend to 2026-06-10.
**Site:** sc-domain:hertfordshiredoors.co.uk

> What's already shipped (homepage title/meta/H1 rewrite, LocalBusiness JSON-LD,
> de-Jo'd copy, broadened positioning) is logged in
> `docs/superpowers/specs/2026-06-13-hertfordshiredoors-rebuild-design.md`.
> This doc is the backlog of everything still to do.

---

## 1. Headline numbers

- ~75–152 clicks / ~7,500–9,200 impressions per 28 days (counts vary by table).
- **Homepage does almost all the work:** 149 clicks / 8,409 imp at **avg position ~20**.
- Trend is improving slowly: avg position 25.4 → 19.7, CTR 0.7% → 2.7% over 89 days.
- **Mobile** drives most clicks (95) at pos ~15; **desktop** has more impressions
  (6,480) but converts poorly (CTR 0.9%, pos ~25). Mobile UX matters most for clicks.

## 2. The biggest findings

### F1 — The homepage ranks well but is barely clicked (CTR problem)
Money terms where the homepage sits at/near the top but gets ~0 clicks:

| Query | Imp | Pos | Clicks |
|---|---|---|---|
| composite doors hertfordshire | 258–288 | **2.0** | 1 |
| front doors hemel hempstead | 210 | 3.1 | 2 |
| doors hemel hempstead | 188 | 4.7 | 0 |
| french doors hemel hempstead | 141 | **1.9** | 0 |
| front doors hertfordshire | 94 | 2.0 | 3 |
| back doors hemel hempstead | 74 | 5.9 | 0 |
| doors berkhamsted | 88 | 3.7 | 0 |

Ranking #2 with near-zero CTR = **title/meta/SERP-presentation problem**, not a
ranking problem. The homepage title/meta rewrite + LocalBusiness schema (shipped)
target exactly this. **Must re-measure CTR in ~4 weeks** to confirm it worked.

### F2 — Keyword cannibalisation (multiple pages fighting for one query)
`composite doors hertfordshire` is matched by FOUR pages at once:

| Page | Pos |
|---|---|
| `/` (homepage) | 2.0 |
| `/composite-front-doors-bovingdon/` | 42.0 |
| `/composite-front-doors-tring/` | 64.2 |
| `/locations/` | 87.9 |

Same for `hertfordshire doors` (homepage #2, but also /locations, /brochures,
/contact-us, /gallery, and 3 location pages all ranking 30–65). This dilutes
authority and confuses Google about the canonical page. **Needs a clear page→intent
map** so each query has one obvious target.

### F3 — Location pages are weak and thin
Tring, Watford, St Albans, Bovingdon, Hempstead, Berkhamsted, Aylesbury all rank
**pos ~28–65** on real local demand (e.g. `front doors watford` 108 imp pos 34,
`front doors st albans` 82 imp pos 32). Content is short, AI-spun, near-duplicate,
and they cannibalise the homepage. High-potential, currently under-built.

### F4 — Demand well beyond composite *front* doors
The site already earns impressions for product types it doesn't properly sell/page:
- **french doors** (pos 1.9 — huge), **back doors** (pos 5.9), **bifold doors**
  (`herts bifold doors` 74 imp), **patio**, **aluminium**, **timber**, **uPVC**.
- **windows**: `hertfordshire windows` 91 imp pos 13.6, 0 clicks — unaddressed demand.
The homepage broadening (shipped) is step 1; dedicated pages are the real win (see I3).

### F5 — Local intent is dominant
"near me", town names, and Hertfordshire/Hemel terms dominate. Local SEO levers
(NAP consistency, schema, Google Business Profile, reviews, town pages) are the
highest-leverage area. NAP is now consistent on-site and in JSON-LD (shipped).

---

## 3. Idea backlog (prioritised)

### Now / next design rounds
- **I1 — Verify the CTR fix.** Pull a fresh GSC snapshot ~2026-07-10 and compare
  homepage CTR on the F1 terms. This validates the title/meta/schema work.
- **I2 — Page→intent map to kill cannibalisation (F2).** Decide one canonical target
  per query cluster: homepage = brand + "composite doors hertfordshire/hemel";
  each town page = "{product} {town}". Trim/redirect overlapping thin pages.
  Make internal links and H1s reflect the map.
- **I3 — Door-type landing pages (F4).** Build distinct, genuinely useful pages:
  composite front doors, **back doors**, **french doors** (already pos 1.9 — quick
  win), **patio/sliding doors**, **bifold doors**, plus aluminium/uPVC/timber as
  sections. Each with its own title/H1/schema and gallery.
- **I4 — Rebuild location pages (F3).** Replace thin AI copy with substantial,
  differentiated town pages: local context, real install photos from that area,
  town-specific testimonials, embedded map, internal links to relevant door types.
  Target `{product} {town}` patterns surfacing in GSC.

### Foundational (technical/local SEO)
- **I5 — Schema beyond homepage.** Add LocalBusiness/BreadcrumbList to all pages;
  Product/ItemList on gallery & door-type pages; Review/AggregateRating from
  Checkatrade; FAQPage where Q&A content exists.
- **I6 — Google Business Profile.** Update/claim with the NEW address (22b Hyde Lane,
  Bovingdon, HP3 0EG) and phone (07786 556885) — critical for "near me"/local pack.
  Ensure NAP matches the site exactly. (Off-site task, but design must mirror it.)
- **I7 — Reviews surfacing.** More on-page reviews with schema; deep-link Checkatrade.
- **I8 — Internal linking + breadcrumbs.** Hub-and-spoke: homepage → door types →
  towns, and cross-link. Add visible breadcrumbs.
- **I9 — sitemap.xml + robots.txt** covering the new IA; submit in GSC.
- **I10 — Image SEO & performance.** Descriptive alt text already decent; add
  width/height everywhere (CLS), compress install photos, lazy-load consistently,
  keep mobile fast (mobile = most clicks).

### Content / conversion
- **I11 — Title/meta sweep** for every remaining page (towns, product pages) using
  the GSC query that page should own. Front-load town + product + brand.
- **I12 — FAQ content** targeting long-tail (cost, security ratings, fitting time,
  composite vs uPVC) — feeds FAQ schema and informational queries.
- **I13 — Windows demand (F4).** Decide whether to address `hertfordshire windows`
  with a page/section or explicitly de-scope (currently 91 imp wasted).
- **I14 — CTA measurement.** Add analytics/event tracking on Door Designer launches
  vs enquiry-form submits so we can judge the new primary-CTA decision with data.

### Watch / re-measure
- Re-pull GSC monthly; track: homepage CTR on F1 terms, position of new door-type &
  town pages, total clicks, mobile vs desktop CTR. **Do not let cannibalisation
  regress** when adding pages — re-check the F2 query after each new page set.

---

## 4. Open questions for Daniel
- Which **door types** are actually sold/fittable (so we only build pages we can
  fulfil)? Especially: french, back, patio, bifold, aluminium, uPVC, timber, windows.
- Is the **Google Business Profile** address/phone being updated to the new NAP? When?
- Are there **town-specific install photos / reviews** available for richer location pages?
- Target geography priority — which towns matter most commercially (vs just impressions)?
