# Hertfordshire Doors Next.js Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the WordPress site at hertfordshiredoors.co.uk with a static-first Next.js site (App Router + Tailwind v4 + Convex + Resend on Vercel) that preserves all 15 live URLs, adds `/door-designer/`, and applies the `home-redesign.html` design sitewide.

**Architecture:** All pages are statically rendered; page copy lives in typed TS files under `content/` and `lib/routes.ts` is the single source of truth for paths/titles/metas (feeding page metadata, the sitemap, and the Playwright smoke suite). Convex stores enquiries (written via a Next server action → Convex mutation → Resend email action) plus `doors`/`galleryItems` read server-side with hourly ISR.

**Tech Stack:** Next.js (latest, App Router, TypeScript), Tailwind CSS v4, Convex, Resend (raw REST from a Convex action), `next/font` (Fraunces + Outfit), GA4 via `@next/third-parties`, `@vercel/analytics` + `@vercel/speed-insights`, Vitest + Testing Library, convex-test, Playwright.

## Global Constraints

- **URL parity:** non-www, trailing slashes. `trailingSlash: true` in `next.config.ts`. Canonical base `https://hertfordshiredoors.co.uk`.
- **The 16 routes:** `/`, `/about/`, `/contact-us/`, `/locations/`, `/gallery/`, `/brochures/`, `/privacy-policy/`, `/thank-you/` (noindex), `/composite-front-doors-aylesbury/`, `/composite-front-doors-bovingdon/`, `/composite-front-doors-hempstead/`, `/composite-front-doors-st-albans/`, `/composite-front-doors-tring/`, `/front-doors-replacement-berkhamsted/`, `/front-doors-watford/`, `/door-designer/`.
- **NAP (exact):** phone display `07786 556885`, link `tel:07786556885`, intl `+447786556885`; address `22b Hyde Lane, Bovingdon, Hertfordshire, HP3 0EG`; email `hello@hertfordshiredoors.co.uk`.
- **All "Design your door" CTAs point to `/door-designer/`** — never the external Azure URL.
- **Design tokens (exact, from archive/css/home-redesign.css):** ink `#0c0d10`, ink-2 `#121419`, ink-3 `#181b21`, paper `#f3efe6`, paper-2 `#e9e2d3`, brass `#c6a15b`, brass-soft `#dcc18a`, cream text `#ece8df`, cream-dim `rgba(236,232,223,.60)`, ink-text `#1b1d22`, ink-text-dim `#6a6357`, line `rgba(236,232,223,.12)`, line-dark `rgba(27,29,34,.14)`, ease `cubic-bezier(.22,.61,.36,1)`, max content width `1280px`. Fonts: Fraunces (display), Outfit (body).
- **Content parity:** body copy for existing pages is ported **verbatim** from the de-Jo'd prototype in `archive/<page>/index.html` (never from `archive/raw/`). Visual reference for the design is `archive/home-redesign.html` + `archive/css/home-redesign.css`.
- **Ratings:** 4.9 / 321 reviews, Checkatrade URL `https://www.checkatrade.com/trades/hertfordshiredoorslimited`.
- **Commits:** conventional-ish messages, **no Co-Authored-By lines**.
- **Mobile-first.** Verify at 375px, 768px, 1280px, 1440px. Honour `prefers-reduced-motion`.
- Working dir: `C:\Users\Danny\WebApps\hertfordshiredoors` (Git Bash paths below).

---

### Task 1: Archive the prototype and scaffold the Next.js app

**Files:**
- Create: `archive/` (moved prototype), Next.js scaffold at repo root (`package.json`, `app/`, `public/`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`)
- Move: `images/*` → `public/images/`, `pdfs/*` → `public/pdfs/`

**Interfaces:**
- Produces: a building Next.js app; assets at `/images/*` and `/pdfs/*`; prototype reference under `archive/`.

- [ ] **Step 1: Archive the prototype**

```bash
cd /c/Users/Danny/WebApps/hertfordshiredoors
mkdir archive
mv index.html home-redesign.html css js raw archive/
mv about brochures contact-us gallery locations privacy-policy thank-you archive/
mv composite-front-doors-aylesbury composite-front-doors-bovingdon composite-front-doors-hempstead composite-front-doors-st-albans composite-front-doors-tring archive/
mv front-doors-replacement-berkhamsted front-doors-watford archive/
```

- [ ] **Step 2: Scaffold Next.js into a temp dir and merge to root** (create-next-app refuses non-empty dirs)

```bash
npx create-next-app@latest .scaffold --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --turbopack --use-npm --yes
rm -rf .scaffold/.git
shopt -s dotglob && mv .scaffold/* . && rmdir .scaffold
rm -f public/*.svg
mkdir -p public/images public/pdfs
mv images/* public/images/ && rmdir images
mv pdfs/* public/pdfs/ && rmdir pdfs
```

- [ ] **Step 3: Set trailing slashes + image formats** — replace `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
```

- [ ] **Step 4: Append archive to .gitignore exclusions check** — ensure `.gitignore` contains `node_modules`, `.next`, `.env*` (scaffold default does). Do NOT ignore `archive/` (it's reference we want versioned) — no change needed, just verify.

- [ ] **Step 5: Verify the build**

Run: `npm run build`
Expected: build succeeds; route `/` listed as static.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: archive prototype, scaffold Next.js app with URL-parity config"
```

---

### Task 2: Design tokens, fonts, base layout

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`

**Interfaces:**
- Produces: Tailwind theme tokens (`bg-ink`, `text-cream`, `text-brass`, `font-display`, `font-sans`, etc.), `.reveal`/`.grain` CSS, font CSS vars `--font-fraunces`/`--font-outfit`.

- [ ] **Step 1: Replace `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-ink: #0c0d10;
  --color-ink-2: #121419;
  --color-ink-3: #181b21;
  --color-paper: #f3efe6;
  --color-paper-2: #e9e2d3;
  --color-brass: #c6a15b;
  --color-brass-soft: #dcc18a;
  --color-cream: #ece8df;
  --color-cream-dim: rgba(236, 232, 223, 0.6);
  --color-ink-text: #1b1d22;
  --color-ink-text-dim: #6a6357;
  --color-line: rgba(236, 232, 223, 0.12);
  --color-line-dark: rgba(27, 29, 34, 0.14);
  --font-display: var(--font-fraunces), Georgia, serif;
  --font-sans: var(--font-outfit), system-ui, sans-serif;
  --ease-soft: cubic-bezier(0.22, 0.61, 0.36, 1);
}

html { scroll-behavior: smooth; }
body {
  @apply bg-ink text-cream font-sans antialiased overflow-x-hidden;
  line-height: 1.6;
}

/* film grain overlay */
.grain {
  position: fixed; inset: 0; z-index: 9999; pointer-events: none; opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* reveal-on-scroll */
.reveal {
  opacity: 0; transform: translateY(26px);
  transition: opacity 0.9s var(--ease-soft), transform 0.9s var(--ease-soft);
  transition-delay: var(--d, 0s);
}
.reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) {
  .reveal { transition: none; opacity: 1; transform: none; }
  html { scroll-behavior: auto; }
}

@keyframes kenburns { from { transform: scale(1.08); } to { transform: scale(1); } }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

- [ ] **Step 2: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hertfordshiredoors.co.uk"),
  title: "Hertfordshire Doors",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${outfit.variable}`}>
      <body>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Visual sanity check**

Run: `npm run dev` and open http://localhost:3000
Expected: near-black `#0c0d10` background, no horizontal scrollbar, grain overlay visible.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: design tokens, Fraunces/Outfit fonts, base layout"
```

---

### Task 3: Site constants, route manifest, JSON-LD builders (+ Vitest setup)

**Files:**
- Create: `lib/site.ts`, `lib/routes.ts`, `lib/schema.ts`, `lib/__tests__/schema.test.ts`, `vitest.config.mts`
- Modify: `package.json` (test script)

**Interfaces:**
- Produces: `SITE` const; `ROUTES: RouteEntry[]` + `routeMeta(path): Metadata` (every page uses this for metadata; sitemap + Playwright iterate `ROUTES`); `localBusinessJsonLd()`, `breadcrumbJsonLd(items: {name: string; path: string}[])`, `JsonLd` React helper.

- [ ] **Step 1: Install test deps**

```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

Add to `package.json` scripts: `"test": "vitest run"`.

- [ ] **Step 2: Create `vitest.config.mts`**

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", include: ["lib/**/*.test.{ts,tsx}", "components/**/*.test.{ts,tsx}", "convex/**/*.test.ts"] },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```

- [ ] **Step 3: Create `lib/site.ts`**

```ts
export const SITE = {
  name: "Hertfordshire Doors",
  url: "https://hertfordshiredoors.co.uk",
  phoneDisplay: "07786 556885",
  phoneHref: "tel:07786556885",
  phoneIntl: "+447786556885",
  email: "hello@hertfordshiredoors.co.uk",
  address: {
    street: "22b Hyde Lane",
    locality: "Bovingdon",
    region: "Hertfordshire",
    postcode: "HP3 0EG",
  },
  checkatrade: "https://www.checkatrade.com/trades/hertfordshiredoorslimited",
  rating: { value: "4.9", count: "321" },
  designerPath: "/door-designer/",
  areaServed: ["Hertfordshire", "Hemel Hempstead", "Bovingdon", "Berkhamsted", "Tring", "St Albans", "Watford", "Aylesbury"],
  ogImage: "/images/AVANTAL.jpg",
} as const;
```

- [ ] **Step 4: Create `lib/routes.ts`** (entries are appended as each page task lands; starts empty)

```ts
import type { Metadata } from "next";
import { SITE } from "./site";

export type RouteEntry = {
  path: string;
  title: string;
  description: string;
  h1: string;
  noindex?: boolean;
};

export const ROUTES: RouteEntry[] = [];

export function routeMeta(path: string): Metadata {
  const r = ROUTES.find((x) => x.path === path);
  if (!r) throw new Error(`No ROUTES entry for ${path}`);
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: path },
    openGraph: { title: r.title, description: r.description, url: path, images: [SITE.ogImage] },
    ...(r.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
```

- [ ] **Step 5: Create `lib/schema.ts`**

```tsx
import { SITE } from "./site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE.name,
    description:
      "Composite door specialists supplying and fitting front, back, french and patio doors across Hertfordshire and Hemel Hempstead.",
    url: `${SITE.url}/`,
    telephone: SITE.phoneIntl,
    email: SITE.email,
    image: `${SITE.url}${SITE.ogImage}`,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postcode,
      addressCountry: "GB",
    },
    areaServed: [...SITE.areaServed],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating.value,
      reviewCount: SITE.rating.count,
    },
    sameAs: [SITE.checkatrade],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Rename the file to `lib/schema.tsx` (it contains JSX).

- [ ] **Step 6: Write the failing test** — `lib/__tests__/schema.test.ts`

```ts
import { describe, it, expect } from "vitest";
import { localBusinessJsonLd, breadcrumbJsonLd } from "../schema";
import { SITE } from "../site";

describe("localBusinessJsonLd", () => {
  it("carries the exact NAP", () => {
    const ld = localBusinessJsonLd();
    expect(ld.telephone).toBe("+447786556885");
    expect(ld.email).toBe("hello@hertfordshiredoors.co.uk");
    expect(ld.address.streetAddress).toBe("22b Hyde Lane");
    expect(ld.address.postalCode).toBe("HP3 0EG");
    expect(ld.aggregateRating.ratingValue).toBe("4.9");
  });
});

describe("breadcrumbJsonLd", () => {
  it("builds absolute positioned items", () => {
    const ld = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about/" },
    ]);
    expect(ld.itemListElement[1]).toMatchObject({
      position: 2,
      item: `${SITE.url}/about/`,
    });
  });
});
```

- [ ] **Step 7: Run tests**

Run: `npm test`
Expected: PASS (2 tests). If schema.tsx import fails, check the `@` alias in vitest.config.mts.

- [ ] **Step 8: Commit**

```bash
git add lib vitest.config.mts package.json package-lock.json
git commit -m "feat: site constants, route manifest, JSON-LD builders with tests"
```

---

### Task 4: Convex — schema, enquiry mutation + Resend action, doors/gallery queries, seed

**Files:**
- Create: `convex/schema.ts`, `convex/enquiries.ts`, `convex/doors.ts`, `convex/gallery.ts`, `convex/seed.ts`, `convex/enquiries.test.ts`, `lib/convexServer.ts`

**Interfaces:**
- Consumes: nothing (independent of UI).
- Produces: `api.enquiries.submit({name, phone, email, message?, sourcePage, company?}) → {ok: true}` (throws `ConvexError(string)` on validation failure); `api.doors.listFeatured() → Door[]`; `api.gallery.list() → GalleryItem[]`; `convexServer()` returning a `ConvexHttpClient` for server components; seed via `npx convex run seed:run`.

- [ ] **Step 1: Install and initialise Convex**

```bash
npm i convex
npm i -D convex-test @edge-runtime/vm
npx convex dev --once --configure=new
```

Accept defaults; project name `hertfordshiredoors`. This writes `NEXT_PUBLIC_CONVEX_URL` + `CONVEX_DEPLOYMENT` to `.env.local` and creates `convex/_generated/`.

- [ ] **Step 2: Create `convex/schema.ts`**

```ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  enquiries: defineTable({
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.optional(v.string()),
    sourcePage: v.string(),
    status: v.union(v.literal("new"), v.literal("contacted"), v.literal("closed")),
  }).index("by_email", ["email"]),
  doors: defineTable({
    name: v.string(),
    tag: v.string(),
    image: v.string(),
    alt: v.string(),
    order: v.number(),
    featured: v.boolean(),
    tall: v.optional(v.boolean()),
  }).index("by_order", ["order"]),
  galleryItems: defineTable({
    image: v.string(),
    alt: v.string(),
    width: v.number(),
    height: v.number(),
    caption: v.optional(v.string()),
    town: v.optional(v.string()),
    doorType: v.optional(v.string()),
    order: v.number(),
  }).index("by_order", ["order"]),
});
```

(`createdAt` from the spec is covered by Convex's built-in `_creationTime`.)

- [ ] **Step 3: Create `convex/enquiries.ts`**

```ts
import { mutation, internalAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { v, ConvexError } from "convex/values";

export const submit = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.optional(v.string()),
    sourcePage: v.string(),
    company: v.optional(v.string()), // honeypot
  },
  handler: async (ctx, args) => {
    if (args.company) return { ok: true as const }; // bot: pretend success, store nothing
    const name = args.name.trim();
    const phone = args.phone.trim();
    const email = args.email.trim().toLowerCase();
    if (!name || name.length > 200) throw new ConvexError("Please tell us your name.");
    if (!/^[0-9+()\s-]{7,20}$/.test(phone)) throw new ConvexError("Please enter a valid phone number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
      throw new ConvexError("Please enter a valid email address.");
    const hourAgo = Date.now() - 3_600_000;
    const recent = await ctx.db
      .query("enquiries")
      .withIndex("by_email", (q) => q.eq("email", email))
      .filter((q) => q.gt(q.field("_creationTime"), hourAgo))
      .collect();
    if (recent.length >= 5)
      throw new ConvexError("Too many enquiries from this address — please call us on 07786 556885.");
    await ctx.db.insert("enquiries", {
      name,
      phone,
      email,
      message: args.message?.trim() || undefined,
      sourcePage: args.sourcePage,
      status: "new",
    });
    await ctx.scheduler.runAfter(0, internal.enquiries.sendEmail, {
      name, phone, email, message: args.message?.trim() ?? "", sourcePage: args.sourcePage, attempt: 1,
    });
    return { ok: true as const };
  },
});

export const sendEmail = internalAction({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.string(),
    sourcePage: v.string(),
    attempt: v.number(),
  },
  handler: async (ctx, a) => {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      console.error("RESEND_API_KEY not set — enquiry saved but email not sent");
      return;
    }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Hertfordshire Doors <enquiries@hertfordshiredoors.co.uk>",
        to: ["hello@hertfordshiredoors.co.uk"],
        reply_to: a.email,
        subject: `New website enquiry from ${a.name}`,
        text: [
          `Name: ${a.name}`,
          `Phone: ${a.phone}`,
          `Email: ${a.email}`,
          `Page: ${a.sourcePage}`,
          "",
          a.message || "(no message)",
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      const body = await res.text();
      if (a.attempt < 3) {
        await ctx.scheduler.runAfter(60_000 * a.attempt, internal.enquiries.sendEmail, {
          ...a, attempt: a.attempt + 1,
        });
      }
      throw new Error(`Resend failed (attempt ${a.attempt}): ${res.status} ${body}`);
    }
  },
});
```

- [ ] **Step 4: Create `convex/doors.ts` and `convex/gallery.ts`**

```ts
// convex/doors.ts
import { query } from "./_generated/server";

export const listFeatured = query({
  args: {},
  handler: async (ctx) =>
    (await ctx.db.query("doors").withIndex("by_order").collect())
      .filter((d) => d.featured)
      .sort((a, b) => a.order - b.order),
});
```

```ts
// convex/gallery.ts
import { query } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => await ctx.db.query("galleryItems").withIndex("by_order").collect(),
});
```

- [ ] **Step 5: Create `convex/seed.ts`** (idempotent; run once per deployment)

```ts
import { internalMutation } from "./_generated/server";

const DOORS = [
  { name: "Pentland Classic", tag: "Duck Egg Blue", image: "/images/Duck-Egg-blue-pentland.jpg", alt: "Duck egg blue Pentland composite door beneath a timber porch", order: 1, featured: true },
  { name: "Endurance", tag: "Postbox Red", image: "/images/Endurance-RED.jpg", alt: "Vibrant red Endurance composite front door framed by climbing roses", order: 2, featured: true },
  { name: "Country Collection", tag: "Abbott", image: "/images/Country-Abbott-Duck-Egg-Blue-1.jpg", alt: "Elegant duck egg blue front door on a contemporary home with topiary", order: 3, featured: true, tall: true },
  { name: "Blackthorne", tag: "Stable Door", image: "/images/BLACKTHORNE.jpg", alt: "Charcoal country-style Blackthorne stable door", order: 4, featured: true },
  { name: "Homeframe", tag: "Modern Black", image: "/images/homeframe-Black-Door.jpg", alt: "Modern black Homeframe door with full-height glazed side panels", order: 5, featured: true },
  { name: "Homeframe", tag: "Heritage Pink", image: "/images/HOMEFRAME-DOOR.jpg", alt: "Pink Homeframe door set in a Cotswold stone house", order: 6, featured: true },
];

const GALLERY = [
  { image: "/images/Pic-Linsey-Youell-cleeve-Racing-Green-Bullion-Pewter.2-225x300.jpeg", alt: "Racing Green door", width: 225, height: 300 },
  { image: "/images/Pearl-Grey-Endurance-Door-240x300.jpg", alt: "Pearl Grey Endurance door", width: 240, height: 300 },
  { image: "/images/MAYON-BLACK-GRAPHITE-SANDBLAST-WITH-NUMERAL-240x300.jpg", alt: "Mayon Black door", width: 240, height: 300 },
  { image: "/images/Lisa-Etna-Anth-Iris-Chrome-out-225x300.jpeg", alt: "Etna Anthracite door", width: 225, height: 300 },
  { image: "/images/Clare-Cream-Bronze-Buillion-Glazing-225x300.jpg", alt: "Cream Bronze door", width: 225, height: 300 },
  { image: "/images/Dan-Kite-ORIGIN-Bi-folding-door-picture-300x300.jpg", alt: "Bi-folding doors in Hertfordshire", width: 300, height: 300 },
  { image: "/images/Dave-Endurance-door-picture-225x300.jpg", alt: "Front door in Hertfordshire", width: 225, height: 300 },
  { image: "/images/Rob-endurance-door-picture-195x300.jpg", alt: "Replacement front door", width: 195, height: 300 },
  { image: "/images/Tracey-Britton-French-doors-with-side-panel-picture-300x300.jpg", alt: "REHAU uPVC French doors", width: 300, height: 300 },
  { image: "/images/REHAU-uPVC-door-300x215.jpg", alt: "REHAU uPVC door", width: 300, height: 215 },
  { image: "/images/Classic-Pentland-Pearl-Grey-225x300.jpg", alt: "Classic Pentland Pearl Grey", width: 225, height: 300 },
  { image: "/images/Country-Tyree--300x225.jpg", alt: "Country Tyree door", width: 300, height: 225 },
  { image: "/images/Cheung-2-225x300.jpeg", alt: "Installed door", width: 225, height: 300 },
  { image: "/images/ARUBA-VIOLET-300x300.jpg", alt: "Aruba Violet door", width: 300, height: 300 },
  { image: "/images/Mayon-Irish-Oak-300x247.jpg", alt: "Mayon Irish Oak", width: 300, height: 247 },
  { image: "/images/Autumn-7-scaled-1-200x300.jpg", alt: "Autumn door", width: 200, height: 300 },
  { image: "/images/endurance-210x300.png", alt: "Endurance door", width: 210, height: 300 },
  { image: "/images/CHIMERA-HALLMARK-PEACOCK-BLUE-SANDBLAST-GRAPHITE-240x300.jpg", alt: "Chimera Peacock Blue door", width: 240, height: 300 },
  { image: "/images/Jim-Preston-Homeframe-pic-2-225x300.jpeg", alt: "Homeframe door", width: 225, height: 300 },
  { image: "/images/Alexandra-Couzins-Etna-sage-gold-hardware-Gracia-Glazing-225x300.jpeg", alt: "Etna sage door", width: 225, height: 300 },
  { image: "/images/Ian-Bleakey-Endurace-door-pic-2-300x300.jpg", alt: "Endurance door installation", width: 300, height: 300 },
  { image: "/images/PIC-Brian-Endurance-and-arched-window-225x300.jpeg", alt: "Endurance door with arched window", width: 225, height: 300 },
];

export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    if (!(await ctx.db.query("doors").first())) {
      for (const d of DOORS) await ctx.db.insert("doors", d);
    }
    if (!(await ctx.db.query("galleryItems").first())) {
      let order = 1;
      for (const g of GALLERY) await ctx.db.insert("galleryItems", { ...g, order: order++ });
    }
    return "seeded";
  },
});
```

- [ ] **Step 6: Create `lib/convexServer.ts`**

```ts
import { ConvexHttpClient } from "convex/browser";

export function convexServer() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
  return new ConvexHttpClient(url);
}
```

- [ ] **Step 7: Write the failing tests** — `convex/enquiries.test.ts`

```ts
// @vitest-environment edge-runtime
import { describe, it, expect } from "vitest";
import { convexTest } from "convex-test";
import { ConvexError } from "convex/values";
import schema from "./schema";
import { api } from "./_generated/api";

const valid = {
  name: "Jane Doe",
  phone: "07700 900123",
  email: "jane@example.com",
  message: "New front door please",
  sourcePage: "/",
};

describe("enquiries.submit", () => {
  it("stores a valid enquiry", async () => {
    const t = convexTest(schema);
    const res = await t.mutation(api.enquiries.submit, valid);
    expect(res.ok).toBe(true);
    const rows = await t.run(async (ctx) => await ctx.db.query("enquiries").collect());
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe("new");
  });

  it("rejects a bad email", async () => {
    const t = convexTest(schema);
    await expect(
      t.mutation(api.enquiries.submit, { ...valid, email: "not-an-email" })
    ).rejects.toThrow(ConvexError);
  });

  it("honeypot swallows bots without storing", async () => {
    const t = convexTest(schema);
    const res = await t.mutation(api.enquiries.submit, { ...valid, company: "Acme" });
    expect(res.ok).toBe(true);
    const rows = await t.run(async (ctx) => await ctx.db.query("enquiries").collect());
    expect(rows).toHaveLength(0);
  });

  it("rate-limits the 6th enquiry from one email in an hour", async () => {
    const t = convexTest(schema);
    for (let i = 0; i < 5; i++) await t.mutation(api.enquiries.submit, valid);
    await expect(t.mutation(api.enquiries.submit, valid)).rejects.toThrow(ConvexError);
  });
});
```

- [ ] **Step 8: Run tests**

Run: `npx convex dev --once` (regenerate types) then `npm test`
Expected: all schema + enquiries tests PASS. (convex-test runs functions locally; the scheduled action is not executed, which is fine.)

- [ ] **Step 9: Seed the dev deployment and set the Resend key**

```bash
npx convex run seed:run
npx convex env set RESEND_API_KEY <value from Daniel's Resend account — ask if not provided>
```

Expected: `"seeded"`. (If the Resend key isn't available yet, skip `env set` — enquiries still save; email logs an error. Flag it in the task report.)

- [ ] **Step 10: Commit**

```bash
git add convex lib/convexServer.ts package.json package-lock.json
git commit -m "feat: Convex schema, enquiry pipeline with Resend + retry, doors/gallery queries, seed"
```

---

### Task 5: Shared UI primitives — Button, Eyebrow, SectionTitle, Reveal

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/Eyebrow.tsx`, `components/ui/SectionTitle.tsx`, `components/ui/Reveal.tsx`, `components/ui/__tests__/ui.test.tsx`

**Interfaces:**
- Produces: `<Button href variant="brass"|"ghost" size="md"|"lg" block? onClick? type?>`, `<Eyebrow light?>`, `<SectionTitle center? as?>`, `<Reveal delay? className?>` — used by every page.

- [ ] **Step 1: Create `components/ui/Button.tsx`**

```tsx
import Link from "next/link";

type Props = {
  href?: string;
  variant?: "brass" | "ghost";
  size?: "md" | "lg";
  block?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
  onClick?: () => void;
  target?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "brass", size = "md", block, type, disabled, onClick, target, children }: Props) {
  const base =
    "inline-flex items-center justify-center gap-[0.6em] font-sans font-medium whitespace-nowrap rounded-full border border-transparent cursor-pointer transition-all duration-[400ms] ease-(--ease-soft)";
  const sizes = size === "lg" ? "px-8 py-[17px] text-base" : "px-[26px] py-3.5 text-[15px]";
  const variants =
    variant === "brass"
      ? "bg-brass text-[#1a160c] shadow-[0_10px_30px_-12px_rgba(198,161,91,.6)] hover:bg-brass-soft hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-12px_rgba(198,161,91,.7)]"
      : "bg-transparent text-cream border-[rgba(236,232,223,.34)] hover:bg-cream hover:text-ink hover:border-cream";
  const cls = `${base} ${sizes} ${variants} ${block ? "w-full" : ""} ${disabled ? "opacity-60 pointer-events-none" : ""}`;
  if (href) {
    return (
      <Link href={href} className={cls} target={target} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={cls} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create `components/ui/Eyebrow.tsx` and `components/ui/SectionTitle.tsx`**

```tsx
// components/ui/Eyebrow.tsx
export function Eyebrow({ light, center, children }: { light?: boolean; center?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.6em] font-sans text-xs font-medium uppercase tracking-[0.22em] ${
        light ? "text-brass-soft" : "text-brass"
      } ${center ? "w-full justify-center text-center" : ""}`}
    >
      {children}
    </span>
  );
}
```

```tsx
// components/ui/SectionTitle.tsx
import type { JSX } from "react";

export function SectionTitle({
  center,
  as: Tag = "h2",
  className = "",
  children,
}: {
  center?: boolean;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={`mt-[18px] font-display font-light leading-[1.02] tracking-[-0.01em] text-[clamp(2.1rem,4.6vw,3.6rem)] [&_em]:text-brass [&_em]:font-normal ${
        center ? "text-center mx-auto" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
```

- [ ] **Step 3: Create `components/ui/Reveal.tsx`**

```tsx
"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export function Reveal({
  delay = 0,
  className = "",
  immediate = false,
  children,
}: {
  delay?: number;
  className?: string;
  immediate?: boolean; // hero: fire on mount without waiting for scroll
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (immediate || !("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Write the failing test** — `components/ui/__tests__/ui.test.tsx`

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../Button";
import { Eyebrow } from "../Eyebrow";

describe("Button", () => {
  it("renders a link when href is given", () => {
    render(<Button href="/door-designer/">Design your door</Button>);
    const a = screen.getByRole("link", { name: "Design your door" });
    expect(a.getAttribute("href")).toBe("/door-designer/");
  });
  it("renders a button element otherwise", () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  });
});

describe("Eyebrow", () => {
  it("renders children", () => {
    render(<Eyebrow>Kind words</Eyebrow>);
    expect(screen.getByText("Kind words")).toBeTruthy();
  });
});
```

- [ ] **Step 5: Run tests**

Run: `npm test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components
git commit -m "feat: shared UI primitives (Button, Eyebrow, SectionTitle, Reveal)"
```

---

### Task 6: Site chrome — Nav + Footer, LocalBusiness JSON-LD sitewide

**Files:**
- Create: `components/layout/Nav.tsx`, `components/layout/Footer.tsx`, `components/layout/__tests__/chrome.test.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `Button`, `SITE`, `localBusinessJsonLd`, `JsonLd`.
- Produces: `<Nav />` (client: scroll state + burger) and `<Footer />` rendered by the root layout on every page.

- [ ] **Step 1: Create `components/layout/Nav.tsx`** (visual reference: header in `archive/home-redesign.html`; links go to real routes)

```tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const LINKS = [
  { href: "/gallery/", label: "Gallery" },
  { href: "/brochures/", label: "Brochures" },
  { href: "/about/", label: "About" },
  { href: "/locations/", label: "Locations" },
  { href: "/contact-us/", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[clamp(20px,5vw,56px)] transition-all duration-[400ms] ease-(--ease-soft) ${
        scrolled ? "py-3.5 bg-[rgba(10,11,14,.82)] backdrop-blur-xl border-b border-line" : "py-[22px] bg-gradient-to-b from-[rgba(8,9,11,.6)] to-transparent"
      }`}
    >
      <Link href="/" className="flex items-center gap-3">
        <span className="grid size-[38px] place-items-center rounded-[9px] bg-brass font-display text-[17px] font-semibold text-[#1a160c]">
          HD
        </span>
        <span className="font-display text-[19px] leading-none">
          Hertfordshire
          <em className="mt-[3px] block font-sans text-xs not-italic uppercase tracking-[0.34em] text-brass">Doors</em>
        </span>
      </Link>

      <nav
        className={`max-lg:fixed max-lg:inset-0 max-lg:z-[-1] max-lg:flex-col max-lg:items-center max-lg:justify-center max-lg:gap-8 max-lg:bg-ink/95 max-lg:backdrop-blur-xl max-lg:text-2xl ${
          open ? "max-lg:flex" : "max-lg:hidden"
        } lg:flex lg:gap-[34px]`}
      >
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-[14.5px] tracking-[0.02em] text-cream-dim transition-colors hover:text-cream max-lg:text-2xl">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <a href={SITE.phoneHref} className="text-[14.5px] text-cream-dim transition-colors hover:text-cream max-sm:hidden">
          {SITE.phoneDisplay}
        </a>
        <span className="max-md:hidden">
          <Button href={SITE.designerPath}>Design your door</Button>
        </span>
        <button
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-px w-6 bg-cream transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-cream transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create `components/layout/Footer.tsx`** (content parity with the footer in `archive/home-redesign.html`)

```tsx
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const EXPLORE = [
  { href: "/", label: "Home" },
  { href: "/brochures/", label: "Brochures" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About Us" },
  { href: "/locations/", label: "Locations" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2 px-[clamp(20px,5vw,56px)] pt-16 pb-8">
      <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <span className="font-display text-[19px]">
            Hertfordshire<em className="mt-[3px] block font-sans text-xs not-italic uppercase tracking-[0.34em] text-brass">Doors</em>
          </span>
          <p className="mt-4 max-w-xs text-sm text-cream-dim">
            Premium composite doors, designed with you and expertly fitted across Hertfordshire and Hemel Hempstead.
          </p>
          <a href={SITE.checkatrade} target="_blank" rel="noopener" className="mt-4 inline-block text-sm text-brass hover:text-brass-soft">
            ★ {SITE.rating.value} on Checkatrade
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="mb-2 font-sans text-xs font-medium uppercase tracking-[0.22em] text-brass">Explore</h4>
          {EXPLORE.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-cream-dim hover:text-cream">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="mb-2 font-sans text-xs font-medium uppercase tracking-[0.22em] text-brass">Get in touch</h4>
          <a href={SITE.phoneHref} className="text-sm text-cream-dim hover:text-cream">{SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`} className="text-sm text-cream-dim hover:text-cream">{SITE.email}</a>
          <span className="text-sm text-cream-dim">
            {SITE.address.street}, {SITE.address.locality},<br />
            {SITE.address.region}, {SITE.address.postcode}
          </span>
        </div>
        <div>
          <h4 className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.22em] text-brass">Ready to begin?</h4>
          <Button href={SITE.designerPath}>Design your door</Button>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1280px] flex-wrap justify-between gap-2 border-t border-line pt-6 text-xs text-cream-dim">
        <span>© {new Date().getFullYear()} Hertfordshire Doors. All rights reserved.</span>
        <Link href="/privacy-policy/" className="hover:text-cream">Privacy Policy</Link>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Wire chrome + sitewide JSON-LD into `app/layout.tsx`** — inside `<body>`:

```tsx
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, localBusinessJsonLd } from "@/lib/schema";
// ...
      <body>
        <div className="grain" aria-hidden="true" />
        <JsonLd data={localBusinessJsonLd()} />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
```

- [ ] **Step 4: Write the failing test** — `components/layout/__tests__/chrome.test.tsx`

```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "../Footer";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("Footer", () => {
  it("shows the exact NAP", () => {
    render(<Footer />);
    expect(screen.getByText("07786 556885")).toBeTruthy();
    expect(screen.getByText("hello@hertfordshiredoors.co.uk")).toBeTruthy();
    expect(screen.getByText(/22b Hyde Lane/)).toBeTruthy();
    expect(screen.getByText(/HP3 0EG/)).toBeTruthy();
  });
  it("designer CTA points at /door-designer/", () => {
    render(<Footer />);
    const cta = screen.getByRole("link", { name: "Design your door" });
    expect(cta.getAttribute("href")).toBe("/door-designer/");
  });
});
```

- [ ] **Step 5: Run tests + build**

Run: `npm test && npm run build`
Expected: PASS; build succeeds.

- [ ] **Step 6: Commit**

```bash
git add components app/layout.tsx
git commit -m "feat: Nav and Footer chrome with sitewide LocalBusiness JSON-LD"
```

---

### Task 7: Quote form → server action → Convex, thank-you page

**Files:**
- Create: `app/actions.ts`, `components/forms/QuoteForm.tsx`, `components/sections/QuoteSection.tsx`, `lib/analytics.ts`, `app/thank-you/page.tsx`, `components/forms/__tests__/quoteform.test.tsx`
- Modify: `lib/routes.ts` (add `/thank-you/` entry)

**Interfaces:**
- Consumes: `api.enquiries.submit`, `convexServer`, `Button`, `routeMeta`.
- Produces: `submitEnquiry(input) → Promise<{ok:true} | {ok:false; error:string}>` server action; `<QuoteSection sourcePage />` (copy + NAP + form) used on home + contact; `trackDesignerClick(location: string)` / `trackQuoteSubmit()` in `lib/analytics.ts`.

- [ ] **Step 1: Create `lib/analytics.ts`** (GA wiring lands in Task 15; these no-op safely until then)

```ts
"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";

export function trackDesignerClick(location: string) {
  try {
    sendGAEvent("event", "door_designer_click", { location });
    track("door_designer_click", { location });
  } catch {
    /* analytics must never break the UI */
  }
}

export function trackQuoteSubmit() {
  try {
    sendGAEvent("event", "quote_submit", {});
    track("quote_submit");
  } catch {}
}
```

Install now so imports resolve: `npm i @next/third-parties @vercel/analytics @vercel/speed-insights`

- [ ] **Step 2: Create `app/actions.ts`**

```ts
"use server";

import { ConvexError } from "convex/values";
import { api } from "@/convex/_generated/api";
import { convexServer } from "@/lib/convexServer";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  message?: string;
  sourcePage: string;
  company?: string;
};

export async function submitEnquiry(input: EnquiryInput): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await convexServer().mutation(api.enquiries.submit, input);
    return { ok: true };
  } catch (e) {
    const msg =
      e instanceof ConvexError && typeof e.data === "string"
        ? e.data
        : "Something went wrong sending your enquiry. Please call us on 07786 556885.";
    return { ok: false, error: msg };
  }
}
```

- [ ] **Step 3: Create `components/forms/QuoteForm.tsx`**

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitEnquiry } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { trackQuoteSubmit } from "@/lib/analytics";

const field =
  "w-full rounded-lg border border-line bg-ink-3 px-4 py-3 text-[15px] text-cream placeholder:text-cream-dim focus:border-brass focus:outline-none";

export function QuoteForm({ sourcePage }: { sourcePage: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const res = await submitEnquiry({
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? "") || undefined,
      company: String(fd.get("company") ?? "") || undefined,
      sourcePage,
    });
    if (res.ok) {
      trackQuoteSubmit();
      router.push("/thank-you/");
    } else {
      setError(res.error);
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      <div>
        <label htmlFor="q-name" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Your name</label>
        <input id="q-name" name="name" type="text" required maxLength={200} className={field} />
      </div>
      <div>
        <label htmlFor="q-phone" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Phone</label>
        <input id="q-phone" name="phone" type="tel" required className={field} />
      </div>
      <div>
        <label htmlFor="q-email" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Email</label>
        <input id="q-email" name="email" type="email" required className={field} />
      </div>
      <div>
        <label htmlFor="q-msg" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">About your project</label>
        <textarea id="q-msg" name="message" rows={3} className={field} />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && (
        <p role="alert" className="rounded-lg border border-brass/40 bg-brass/10 px-4 py-3 text-sm text-brass-soft">
          {error}
        </p>
      )}
      <Button type="submit" block disabled={pending}>
        {pending ? "Sending…" : "Request my free quote"}
      </Button>
      <p className="text-center text-xs text-cream-dim">Free &amp; no obligation. We never share your details.</p>
    </form>
  );
}
```

- [ ] **Step 4: Create `components/sections/QuoteSection.tsx`** (copy parity: quote section of `archive/home-redesign.html`)

```tsx
import { SITE } from "@/lib/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteForm } from "@/components/forms/QuoteForm";

export function QuoteSection({ sourcePage }: { sourcePage: string }) {
  return (
    <section id="quote" className="mx-auto grid max-w-[1280px] gap-14 px-[clamp(20px,5vw,56px)] py-24 lg:grid-cols-2">
      <div>
        <Reveal><Eyebrow>Prefer to talk it through?</Eyebrow></Reveal>
        <Reveal delay={0.1}><SectionTitle>Request your<br />free quote</SectionTitle></Reveal>
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-md text-cream-dim">
            Leave your details and we&apos;ll get back to you for a friendly, no-pressure chat about your new door.
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <ul className="mt-8 flex flex-col gap-3 text-[15px]">
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Call</span><a href={SITE.phoneHref} className="hover:text-brass">{SITE.phoneDisplay}</a></li>
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Email</span><a href={`mailto:${SITE.email}`} className="hover:text-brass">{SITE.email}</a></li>
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Visit</span>{SITE.address.street}, {SITE.address.locality}, {SITE.address.region}, {SITE.address.postcode}</li>
          </ul>
        </Reveal>
      </div>
      <Reveal delay={0.2} className="rounded-2xl border border-line bg-ink-2 p-8">
        <QuoteForm sourcePage={sourcePage} />
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 5: Add the `/thank-you/` route entry to `ROUTES` in `lib/routes.ts`**

```ts
export const ROUTES: RouteEntry[] = [
  {
    path: "/thank-you/",
    title: "Thank You | Hertfordshire Doors",
    description: "Thank you for contacting Hertfordshire Doors. We'll be in touch shortly.",
    h1: "Thank you",
    noindex: true,
  },
];
```

- [ ] **Step 6: Create `app/thank-you/page.tsx`**

```tsx
import { routeMeta } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = routeMeta("/thank-you/");

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <Eyebrow center>Message received</Eyebrow>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.02]">Thank you</h1>
      <p className="mt-6 max-w-md text-cream-dim">
        We&apos;ve got your enquiry and will be in touch shortly. If it&apos;s urgent, call us on{" "}
        <a href={SITE.phoneHref} className="text-brass hover:text-brass-soft">{SITE.phoneDisplay}</a>.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/gallery/" variant="ghost">Browse the gallery</Button>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Write the failing test** — `components/forms/__tests__/quoteform.test.tsx`

```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/analytics", () => ({ trackQuoteSubmit: vi.fn() }));
const submitEnquiry = vi.fn();
vi.mock("@/app/actions", () => ({ submitEnquiry: (...a: unknown[]) => submitEnquiry(...a) }));

import { QuoteForm } from "../QuoteForm";

function fill() {
  fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "Jane" } });
  fireEvent.change(screen.getByLabelText(/phone/i), { target: { value: "07700900123" } });
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "jane@example.com" } });
}

describe("QuoteForm", () => {
  it("redirects to /thank-you/ on success", async () => {
    submitEnquiry.mockResolvedValue({ ok: true });
    render(<QuoteForm sourcePage="/" />);
    fill();
    fireEvent.submit(screen.getByRole("button", { name: /request my free quote/i }).closest("form")!);
    await waitFor(() => expect(push).toHaveBeenCalledWith("/thank-you/"));
  });

  it("shows the server error and keeps input on failure", async () => {
    submitEnquiry.mockResolvedValue({ ok: false, error: "Please enter a valid phone number." });
    render(<QuoteForm sourcePage="/" />);
    fill();
    fireEvent.submit(screen.getByRole("button", { name: /request my free quote/i }).closest("form")!);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/valid phone number/));
    expect((screen.getByLabelText(/your name/i) as HTMLInputElement).value).toBe("Jane");
  });
});
```

- [ ] **Step 8: Run tests + build**

Run: `npm test && npm run build`
Expected: PASS; `/thank-you/` builds static.

- [ ] **Step 9: Commit**

```bash
git add app components lib package.json package-lock.json
git commit -m "feat: quote form pipeline (server action -> Convex), thank-you page, analytics events"
```

---

### Task 8: Homepage

**Files:**
- Create: `components/home/Hero.tsx`, `components/home/Marquee.tsx`, `components/home/DoorRail.tsx`, `components/home/CraftSplit.tsx`, `components/home/Values.tsx`, `components/home/ProcessSteps.tsx`, `components/home/Praise.tsx`, `components/sections/DesignerCta.tsx`
- Modify: `app/page.tsx`, `lib/routes.ts` (add `/` entry)

**Interfaces:**
- Consumes: `api.doors.listFeatured`, `convexServer`, all UI primitives, `QuoteSection`, `trackDesignerClick`.
- Produces: `<DesignerCta />` reused by inner pages; `Door` type `{name: string; tag: string; image: string; alt: string; tall?: boolean}` consumed by `DoorRail`.

**Copy parity:** every heading/paragraph below is verbatim from `archive/home-redesign.html`. Cross-check the finished page against it side-by-side in the browser.

- [ ] **Step 1: Add the `/` entry to `ROUTES`**

```ts
{
  path: "/",
  title: "Composite Front Doors Hertfordshire | Supplied & Fitted | Hertfordshire Doors",
  description:
    "Beautiful, secure composite doors supplied and fitted across Hertfordshire and Hemel Hempstead — front, back, french and patio doors. Design yours online today.",
  h1: "Composite doors you'll be proud of",
},
```

- [ ] **Step 2: Create `components/home/Hero.tsx`**

```tsx
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/AVANTAL.jpg"
          alt="Contemporary black composite front door with glazed panels and brushed-steel handle, fitted on a Hertfordshire home"
          fill
          priority
          sizes="100vw"
          className="object-cover motion-safe:animate-[kenburns_9s_var(--ease-soft)_both]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      </div>
      <div className="relative mx-auto w-full max-w-[1280px] px-[clamp(20px,5vw,56px)] pt-40 pb-24">
        <Reveal immediate><Eyebrow light>Hertfordshire &amp; Hemel Hempstead · Est. for over a decade</Eyebrow></Reveal>
        <h1 className="mt-5 font-display font-light leading-[1.02] tracking-[-0.01em] text-[clamp(2.6rem,6.5vw,5rem)]">
          <Reveal immediate delay={0.05}><span>Composite doors</span></Reveal>
          <Reveal immediate delay={0.18}><span>you&apos;ll be <em className="font-normal text-brass">proud</em> of</span></Reveal>
        </h1>
        <Reveal immediate delay={0.32}>
          <p className="mt-6 max-w-xl text-lg text-cream-dim">
            Beautiful, secure composite doors — front, back, french &amp; patio — designed with you and expertly fitted across Hertfordshire.
          </p>
        </Reveal>
        <Reveal immediate delay={0.44}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={SITE.designerPath} size="lg">Design your door</Button>
            <Button href="#quote" variant="ghost" size="lg">Request a quote</Button>
          </div>
        </Reveal>
        <Reveal immediate delay={0.56}>
          <div className="mt-9 flex flex-wrap items-center gap-4 text-sm text-cream-dim">
            <span><strong className="text-cream">4.9</strong> Checkatrade</span>
            <span className="size-1 rounded-full bg-brass" />
            <span><strong className="text-cream">321+</strong> happy homeowners</span>
            <span className="size-1 rounded-full bg-brass" />
            <span>No pushy sales</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/home/Marquee.tsx`**

```tsx
const BRANDS = ["Endurance", "Homeframe", "Avantal", "REHAU", "Secured by Design"];

export function Marquee() {
  const strip = [...BRANDS, ...BRANDS];
  return (
    <div className="overflow-hidden border-y border-line bg-ink-2 py-5" aria-hidden="true">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 motion-reduce:animate-none">
        {strip.map((b, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg text-cream-dim">
            {b} <span className="text-xs text-brass">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `components/home/DoorRail.tsx`** (client; drag logic ported from `archive/js/home-redesign.js`)

```tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Door = { name: string; tag: string; image: string; alt: string; tall?: boolean };

export function DoorRail({ doors }: { doors: Door[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: 0 });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setProgress(max > 0 ? rail.scrollLeft / max : 0);
    };
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    const rail = railRef.current!;
    drag.current = { down: true, startX: e.clientX, startScroll: rail.scrollLeft, moved: 0 };
    rail.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current.down) return;
    const rail = railRef.current!;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.abs(dx);
    rail.scrollLeft = drag.current.startScroll - dx;
  }
  function onPointerUp(e: React.PointerEvent) {
    drag.current.down = false;
    railRef.current?.releasePointerCapture(e.pointerId);
  }

  return (
    <>
      <div
        ref={railRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex cursor-grab select-none gap-6 overflow-x-auto px-[clamp(20px,5vw,56px)] pb-4 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {doors.map((d) => (
          <article key={`${d.name}-${d.tag}`} className="w-[min(72vw,340px)] shrink-0">
            <div className={`relative overflow-hidden rounded-2xl ${d.tall ? "aspect-[3/4.6]" : "aspect-[3/4]"}`}>
              <Image src={d.image} alt={d.alt} fill sizes="(max-width: 768px) 72vw, 340px" className="object-cover transition-transform duration-700 ease-(--ease-soft) hover:scale-105" draggable={false} />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-lg">{d.name}</span>
              <span className="text-sm text-cream-dim">{d.tag}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="mx-[clamp(20px,5vw,56px)] mt-6 h-px max-w-[220px] bg-line">
        <span
          className="block h-px w-[18%] bg-brass transition-transform duration-150"
          style={{ transform: `translateX(${progress * (100 / 0.18 - 100)}%)` }}
        />
      </div>
    </>
  );
}
```

- [ ] **Step 5: Create the remaining home sections.** Each is a server component using `Eyebrow`/`SectionTitle`/`Reveal`, with copy verbatim from `archive/home-redesign.html`:

`components/home/CraftSplit.tsx` — two-column: image `/images/Duck-Egg-blue-pentland.jpg` (alt "Beautifully finished composite door fitted by Hertfordshire Doors") with floating badge "4.9 / Checkatrade rated"; body: eyebrow "02 — Why homeowners choose us", H2 "Choosing a door shouldn't feel stressful", the two paragraphs from the archive ("Hundreds of styles, confusing specs…" and "We give you honest, straight advice…"), stats row `321+ Happy homeowners / 4.9 Checkatrade rating / 10+ Years of doors`.

`components/home/Values.tsx` — centered eyebrow "What the right door changes", H2 "More than an entrance", three numbered cards: 01 "A warmer home" ("No more draughts or cold hallways. A modern composite door keeps the warmth in — and your heating bills down."), 02 "Peace of mind" ("Secured by Design locks and reinforced frames mean you can sleep soundly knowing your family is safe."), 03 "Kerb appeal" ("A beautiful front door transforms how your whole home feels. Expect compliments from the neighbours.").

`components/home/ProcessSteps.tsx` — eyebrow "03 — How it works", H2 "Three steps to a door you'll love", ordered steps: 01 "Design your door" ("Use our online Door Designer to pick the style, colour, glass and hardware — or request a quote and we'll guide you through every option."), 02 "Free survey & quote" ("We measure everything properly so your door fits perfectly first time, then give you a clear, fair, no-obligation quote."), 03 "Expert fitting" ("Professional installation that respects your home. Then enjoy a beautiful, secure entrance every time you come home.").

`components/home/Praise.tsx` — centered eyebrow "Kind words", H2 "Don't just take our word for it", two ★★★★★ quotes: Rupa ("Brilliant service — the team at Hertfordshire Doors was professional and competitive on price. We bought an Endurance door and flag window and the quality is brilliant. Would definitely recommend and use again.") and David Groom ("Hertfordshire Doors supplied and installed my lovely doors and windows. We received fantastic service and the quality is amazing."), both attributed "Hertfordshire".

- [ ] **Step 6: Create `components/sections/DesignerCta.tsx`** (client wrapper for tracking; reused on inner pages)

```tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { trackDesignerClick } from "@/lib/analytics";

export function DesignerCta({ source }: { source: string }) {
  return (
    <section className="relative overflow-hidden py-28 text-center">
      <Image src="/images/homeframe-Black-Door.jpg" alt="" fill sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto max-w-2xl px-6">
        <Reveal><Eyebrow light center>Try it yourself</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-light leading-[1.02]">Design your perfect door</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 text-cream-dim">
            Pick the style, colour, glazing and hardware — and see exactly how your new door will look before you commit. It only takes a few minutes.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8">
            <Button href={SITE.designerPath} size="lg" onClick={() => trackDesignerClick(source)}>
              Launch the Door Designer
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Assemble `app/page.tsx`**

```tsx
import { routeMeta } from "@/lib/routes";
import { convexServer } from "@/lib/convexServer";
import { api } from "@/convex/_generated/api";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { DoorRail } from "@/components/home/DoorRail";
import { CraftSplit } from "@/components/home/CraftSplit";
import { Values } from "@/components/home/Values";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Praise } from "@/components/home/Praise";
import { DesignerCta } from "@/components/sections/DesignerCta";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";

export const metadata = routeMeta("/");
export const revalidate = 3600;

export default async function HomePage() {
  const doors = await convexServer().query(api.doors.listFeatured, {});

  return (
    <>
      <Hero />
      <Marquee />
      <section id="collection" className="py-24">
        <div className="mx-auto mb-12 flex max-w-[1280px] flex-wrap items-end justify-between gap-8 px-[clamp(20px,5vw,56px)]">
          <div>
            <Reveal><Eyebrow>01 — Recently fitted</Eyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Doors our customers<br />fell for</SectionTitle></Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-cream-dim">
              Every door is chosen for the home it belongs to. Drag to explore a few we&apos;ve recently designed and fitted across the county.
            </p>
          </Reveal>
        </div>
        <DoorRail doors={doors.map(({ name, tag, image, alt, tall }) => ({ name, tag, image, alt, tall }))} />
        <div className="mx-auto mt-8 max-w-[1280px] px-[clamp(20px,5vw,56px)]">
          <Link href="/gallery/" className="inline-flex items-center gap-2 border-b border-line pb-1.5 text-sm tracking-[0.04em] transition-colors hover:border-brass hover:text-brass">
            View the full gallery →
          </Link>
        </div>
      </section>
      <CraftSplit />
      <Values />
      <ProcessSteps />
      <Praise />
      <DesignerCta source="home" />
      <QuoteSection sourcePage="/" />
    </>
  );
}
```

- [ ] **Step 8: Verify against the reference**

Run: `npm run build && npm run start`, open http://localhost:3000 beside `archive/home-redesign.html` (open the file in a second tab).
Expected: section-for-section match (hero, marquee, rail with 6 doors from Convex, craft, values, process, praise, designer CTA, quote form). Check 375px and 1440px widths in devtools. `npm test` still green.

- [ ] **Step 9: Commit**

```bash
git add app components lib
git commit -m "feat: homepage — cinematic hero, door rail from Convex, full section port"
```

---

### Task 9: Playwright smoke suite (manifest-driven)

**Files:**
- Create: `playwright.config.ts`, `tests/e2e/routes.spec.ts`
- Modify: `package.json` (script `"test:e2e": "playwright test"`), `vitest.config.mts` (exclude `tests/e2e`)

**Interfaces:**
- Consumes: `ROUTES` from `lib/routes.ts` — every later page task appends its entry, and this suite picks it up automatically.
- Produces: the gate every page task runs: `npm run test:e2e`.

- [ ] **Step 1: Install**

```bash
npm i -D @playwright/test
npx playwright install chromium
```

- [ ] **Step 2: Create `playwright.config.ts`**

```ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  use: { baseURL: "http://localhost:3111" },
  webServer: {
    command: "npm run build && npx next start -p 3111",
    url: "http://localhost:3111",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
```

- [ ] **Step 3: Create `tests/e2e/routes.spec.ts`**

```ts
import { test, expect } from "@playwright/test";
import { ROUTES } from "../../lib/routes";
import { SITE } from "../../lib/site";

for (const route of ROUTES) {
  test(`smoke: ${route.path}`, async ({ page }) => {
    const res = await page.goto(route.path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE.url}${route.path}`);
    await expect(page.locator("h1")).toContainText(route.h1);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((s) => s.includes("HomeAndConstructionBusiness"))).toBe(true);
    if (route.noindex) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });
}
```

- [ ] **Step 4: Exclude e2e from Vitest** — in `vitest.config.mts` add `exclude: ["tests/e2e/**", "node_modules/**"]` under `test`.

- [ ] **Step 5: Run the suite**

Run: `npm run test:e2e`
Expected: 2 tests pass (`/` and `/thank-you/`). If the canonical assertion fails on `/`, check `metadataBase` + `alternates.canonical`.

- [ ] **Step 6: Commit**

```bash
git add playwright.config.ts tests vitest.config.mts package.json package-lock.json
git commit -m "test: manifest-driven Playwright smoke suite"
```

---

### Task 10: Inner-page scaffolding (PageHero, Breadcrumbs, CtaBand) + About page

**Files:**
- Create: `components/layout/PageHero.tsx`, `components/layout/Breadcrumbs.tsx`, `components/sections/CtaBand.tsx`, `app/about/page.tsx`, `content/about.ts`
- Modify: `lib/routes.ts` (add `/about/`)

**Interfaces:**
- Consumes: `breadcrumbJsonLd`, `JsonLd`, UI primitives, `DesignerCta`.
- Produces: `<PageHero eyebrow title lede? crumbs={[{name, path}]} />` (renders H1 + visible breadcrumbs + BreadcrumbList JSON-LD) and `<CtaBand source />` — the standard closer for ALL inner pages.

- [ ] **Step 1: Create `components/layout/Breadcrumbs.tsx`**

```tsx
import Link from "next/link";
import { breadcrumbJsonLd, JsonLd } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs tracking-[0.06em] text-cream-dim">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="flex flex-wrap gap-2">
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span className="text-brass">/</span>}
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="hover:text-cream">{c.name}</Link>
            ) : (
              <span aria-current="page" className="text-cream">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

- [ ] **Step 2: Create `components/layout/PageHero.tsx`**

```tsx
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="border-b border-line bg-ink-2 px-[clamp(20px,5vw,56px)] pt-36 pb-16">
      <div className="mx-auto max-w-[1280px]">
        <Reveal immediate><Breadcrumbs crumbs={crumbs} /></Reveal>
        <Reveal immediate delay={0.08}><div className="mt-8"><Eyebrow>{eyebrow}</Eyebrow></div></Reveal>
        <Reveal immediate delay={0.16}>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.05] tracking-[-0.01em] [&_em]:text-brass [&_em]:font-normal">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal immediate delay={0.24}>
            <p className="mt-6 max-w-2xl text-lg text-cream-dim">{lede}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/CtaBand.tsx`** (the "Ready for a front door you'll be proud of?" closer every prototype page ends with)

```tsx
"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { trackDesignerClick } from "@/lib/analytics";

export function CtaBand({ source }: { source: string }) {
  return (
    <section className="border-t border-line bg-ink-2 px-[clamp(20px,5vw,56px)] py-20 text-center">
      <Reveal>
        <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05]">
          Ready for a front door you&apos;ll be <em className="font-normal not-italic text-brass">proud</em> of?
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mx-auto mt-5 max-w-xl text-cream-dim">
          Design your door online in minutes, or request a free, no-obligation quote.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={SITE.designerPath} size="lg" onClick={() => trackDesignerClick(source)}>Design your door</Button>
          <Button href="/contact-us/" variant="ghost" size="lg">Request a quote</Button>
        </div>
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 4: Add `/about/` to `ROUTES`**

```ts
{
  path: "/about/",
  title: "About Us | Composite Door Specialists | Hertfordshire Doors",
  description:
    "Hertfordshire Doors supplies and fits secure, stylish composite doors across Hertfordshire and Hemel Hempstead. Honest advice, fair prices, no pushy sales.",
  h1: "You deserve a front door you're proud of — without the pushy sales",
},
```

- [ ] **Step 5: Create `content/types.ts` and `content/about.ts`** — first the shared type (location pages reuse it in Task 12):

```ts
// content/types.ts
export type ContentSection = { heading: string; paragraphs: string[]; bullets?: string[] };
```

Then `content/about.ts`, porting the About copy **verbatim** from `archive/about/index.html` (the three body H2 sections are: "Buying a new front door shouldn't be stressful", "A better way to buy a door", "A personal service from start to finish"; the closing "Ready for a front door…" CTA is replaced by `CtaBand`):

```ts
import type { ContentSection } from "./types";

export const ABOUT: { lede: string; sections: ContentSection[] } = {
  lede: "<first intro paragraph from archive/about/index.html, verbatim>",
  sections: [
    // one entry per H2 above, paragraphs verbatim
  ],
};
```

Acceptance: every paragraph of archive About body copy appears verbatim — no summarising, no rewriting.

- [ ] **Step 6: Create `app/about/page.tsx`**

```tsx
import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT } from "@/content/about";

export const metadata = routeMeta("/about/");

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>You deserve a front door you&apos;re proud of — <em>without the pushy sales</em></>}
        lede={ABOUT.lede}
        crumbs={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about/" }]}
      />
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] py-20">
        {ABOUT.sections.map((s, i) => (
          <Reveal key={s.heading} delay={i * 0.05} className="mb-14">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">{s.heading}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="mt-5 text-cream-dim">{p}</p>
            ))}
            {s.bullets && (
              <ul className="mt-5 list-none space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-cream-dim"><span className="text-brass">—</span>{b}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
      <CtaBand source="about" />
    </>
  );
}
```

Note: the H1 in `PageHero` must match `ROUTES` `h1` text (the smoke test uses `toContainText`; the `<em>` split is fine because `containText` ignores markup).

- [ ] **Step 7: Run the gates**

Run: `npm test && npm run test:e2e`
Expected: all green — the suite now covers `/about/` automatically.

- [ ] **Step 8: Commit**

```bash
git add app components content lib
git commit -m "feat: inner-page scaffolding (PageHero, Breadcrumbs, CtaBand) and About page"
```

---

### Task 11: Contact page

**Files:**
- Create: `app/contact-us/page.tsx`
- Modify: `lib/routes.ts`

**Interfaces:**
- Consumes: `PageHero`, `QuoteSection`, `CtaBand`, `SITE`.

- [ ] **Step 1: Add `/contact-us/` to `ROUTES`**

```ts
{
  path: "/contact-us/",
  title: "Contact Us | Composite Doors in Hertfordshire | Hertfordshire Doors",
  description:
    "Contact Hertfordshire Doors in Bovingdon. Call us on 07786 556885, email hello@hertfordshiredoors.co.uk, or send a message about your new door.",
  h1: "Let's talk",
},
```

- [ ] **Step 2: Create `app/contact-us/page.tsx`** — `PageHero` (eyebrow "Contact", title "Let's talk", lede ported verbatim from the intro paragraph in `archive/contact-us/index.html`, crumbs Home → Contact Us), then three NAP cards (Call / Email / Visit — Visit links to `https://maps.google.com/?q=22b+Hyde+Lane,+Bovingdon,+HP3+0EG`), then `<QuoteSection sourcePage="/contact-us/" />`. No `CtaBand` (the form IS the CTA). Port any remaining body copy from the archive page verbatim above the form.

```tsx
import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata = routeMeta("/contact-us/");

const CARDS = [
  { label: "Call", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  {
    label: "Visit",
    value: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}`,
    href: "https://maps.google.com/?q=22b+Hyde+Lane,+Bovingdon,+HP3+0EG",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s talk</>}
        lede="<intro paragraph from archive/contact-us/index.html, verbatim>"
        crumbs={[{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us/" }]}
      />
      <div className="mx-auto grid max-w-[1280px] gap-6 px-[clamp(20px,5vw,56px)] py-16 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <a href={c.href} className="block rounded-2xl border border-line bg-ink-2 p-7 transition-colors hover:border-brass/50">
              <span className="text-xs uppercase tracking-[0.22em] text-brass">{c.label}</span>
              <p className="mt-3 text-[15px]">{c.value}</p>
            </a>
          </Reveal>
        ))}
      </div>
      <QuoteSection sourcePage="/contact-us/" />
    </>
  );
}
```

(Replace the `lede` placeholder with the real archive paragraph during implementation — that is the only permitted edit.)

- [ ] **Step 3: Run gates** — `npm run test:e2e` → `/contact-us/` passes.

- [ ] **Step 4: Commit**

```bash
git add app lib
git commit -m "feat: contact page with NAP cards and quote form"
```

---

### Task 12: Location template, 7 town pages, locations hub

**Files:**
- Create: `content/types.ts` (if not already), `content/locations/index.ts`, `content/locations/tring.ts` (+ 6 siblings: `aylesbury.ts`, `bovingdon.ts`, `hempstead.ts`, `st-albans.ts`, `berkhamsted.ts`, `watford.ts`), `app/[location]/page.tsx`, `app/locations/page.tsx`
- Modify: `lib/routes.ts` (8 entries)

**Interfaces:**
- Consumes: `PageHero`, `CtaBand`, `DesignerCta`, `ContentSection` from `content/types.ts`.
- Produces: `LocationContent` type; `LOCATIONS: LocationContent[]` from `content/locations/index.ts` (also used by the hub page and `generateStaticParams`).

- [ ] **Step 1: Create the type + registry** — `content/types.ts`:

```ts
export type ContentSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type LocationContent = {
  slug: string; // e.g. "composite-front-doors-tring" — must equal the live URL segment
  town: string; // e.g. "Tring"
  h1: string;
  lede: string; // first paragraph, verbatim from archive
  sections: ContentSection[]; // remaining body copy, verbatim from archive
};
```

`content/locations/index.ts`:

```ts
import type { LocationContent } from "../types";
import { tring } from "./tring";
import { aylesbury } from "./aylesbury";
import { bovingdon } from "./bovingdon";
import { hempstead } from "./hempstead";
import { stAlbans } from "./st-albans";
import { berkhamsted } from "./berkhamsted";
import { watford } from "./watford";

export const LOCATIONS: LocationContent[] = [tring, aylesbury, bovingdon, hempstead, stAlbans, berkhamsted, watford];
```

- [ ] **Step 2: Add the 8 `ROUTES` entries.** Exact values (descriptions are the current live metas, kept for parity; titles/H1s follow the page→intent map):

```ts
{ path: "/locations/", title: "Areas We Cover | Door Fitting Across Hertfordshire | Hertfordshire Doors", description: "Hertfordshire Doors serves Tring, Aylesbury, Bovingdon, St Albans, Berkhamsted, Watford and Hemel Hempstead.", h1: "Serving Hertfordshire one door at a time" },
{ path: "/composite-front-doors-tring/", title: "Composite Front Doors Tring | Supplied & Fitted | Hertfordshire Doors", description: "Looking for composite front doors in Tring? Hertfordshire Doors offers high-quality, secure, and stylish replacement doors.", h1: "Composite Front Doors in Tring" },
{ path: "/composite-front-doors-aylesbury/", title: "Composite Front Doors Aylesbury | Supplied & Fitted | Hertfordshire Doors", description: "Get high-quality composite front doors in Aylesbury. Reliable front door replacement and suppliers from Hertfordshire Doors.", h1: "Composite Front Doors in Aylesbury" },
{ path: "/composite-front-doors-bovingdon/", title: "Composite Front Doors Bovingdon | Supplied & Fitted | Hertfordshire Doors", description: "Find premium composite front doors in Bovingdon. Trusted front door suppliers and replacements from Hertfordshire Doors.", h1: "Composite Front Doors in Bovingdon" },
{ path: "/composite-front-doors-st-albans/", title: "Composite Front Doors St Albans | Supplied & Fitted | Hertfordshire Doors", description: "Explore our exquisite collection of composite and front doors in St Albans from Hertfordshire Doors.", h1: "Composite Front Doors in St Albans" },
{ path: "/composite-front-doors-hempstead/", title: "Front Doors Hemel Hempstead | Composite Door Specialists | Hertfordshire Doors", description: "Discover our premium selection of composite and front doors in Hemel Hempstead. Hertfordshire Doors supplies and fits secure, stylish doors.", h1: "Composite & Front Doors in Hemel Hempstead" },
{ path: "/front-doors-replacement-berkhamsted/", title: "Front Door Replacement Berkhamsted | Composite Doors | Hertfordshire Doors", description: "Upgrade your home with our front door replacement service in Berkhamsted. Quality composite doors from Hertfordshire Doors.", h1: "Front Door Replacement in Berkhamsted" },
{ path: "/front-doors-watford/", title: "Front Doors Watford | Supplied & Fitted | Hertfordshire Doors", description: "Enhance your home's entrance with our front doors in Watford. Hertfordshire Doors offers quality doors from top brands.", h1: "Front Doors in Watford" },
```

The `h1` values above are the new on-page H1s — content files must use the same strings.

- [ ] **Step 3: Populate the 7 content files.** For each slug, open `archive/<slug>/index.html`, and port the body copy **verbatim** into the `LocationContent` shape: `lede` = the paragraph directly under the H1; `sections` = each H2 with its paragraphs/bullets (skip the final "Ready for a front door you'll be proud of?" section — `CtaBand` replaces it, and skip any embedded enquiry-form markup — the template adds CTAs). Example skeleton (`content/locations/tring.ts`):

```ts
import type { LocationContent } from "../types";

export const tring: LocationContent = {
  slug: "composite-front-doors-tring",
  town: "Tring",
  h1: "Composite Front Doors in Tring",
  lede: "<paragraph under the H1 in archive/composite-front-doors-tring/index.html>",
  sections: [
    { heading: "Transform Your Tring Home with Secure, Stylish Composite Front Doors", paragraphs: ["<verbatim>"] },
    { heading: "Design Your Perfect Door (in minutes)", paragraphs: ["<verbatim>"] },
    { heading: "Why Tring Homeowners Choose Our Composite Doors", paragraphs: ["<verbatim>"], bullets: ["<if the archive uses a list>"] },
  ],
};
```

Acceptance per file: every paragraph of archive body copy appears (no summarising, no rewriting); no "Jo" mentions exist in the archive versions — if one slips through, genericise to "the team at Hertfordshire Doors".

- [ ] **Step 4: Create `app/[location]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import { routeMeta } from "@/lib/routes";
import { LOCATIONS } from "@/content/locations";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { DesignerCta } from "@/components/sections/DesignerCta";
import { Reveal } from "@/components/ui/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  return routeMeta(`/${location}/`);
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const loc = LOCATIONS.find((l) => l.slug === location);
  if (!loc) notFound();

  return (
    <>
      <PageHero
        eyebrow={`Serving ${loc.town}`}
        title={loc.h1}
        lede={loc.lede}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations/" },
          { name: loc.town, path: `/${loc.slug}/` },
        ]}
      />
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] py-20">
        {loc.sections.map((s, i) => (
          <Reveal key={s.heading} delay={i * 0.05} className="mb-14">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">{s.heading}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="mt-5 text-cream-dim">{p}</p>
            ))}
            {s.bullets && (
              <ul className="mt-5 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-cream-dim"><span className="text-brass">—</span>{b}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
      <DesignerCta source={`location:${loc.slug}`} />
      <CtaBand source={`location:${loc.slug}`} />
    </>
  );
}
```

- [ ] **Step 5: Create `app/locations/page.tsx`** — `PageHero` (eyebrow "Areas we cover", title "Serving Hertfordshire one door at a time", lede ported from `archive/locations/index.html` intro, crumbs Home → Locations), then a card grid over `LOCATIONS`: each card links to `/${slug}/` with the town name in `font-display` and the town page's H1 as supporting text. Close with `<CtaBand source="locations" />`.

- [ ] **Step 6: Run gates**

Run: `npm test && npm run test:e2e`
Expected: e2e now covers 12 routes, all green. Confirm `npm run build` lists each town URL as prerendered (SSG).

- [ ] **Step 7: Commit**

```bash
git add app content lib
git commit -m "feat: seven town pages from typed content plus locations hub"
```

---

### Task 13: Gallery page (Convex-fed, ISR)

**Files:**
- Create: `app/gallery/page.tsx`
- Modify: `lib/routes.ts`

**Interfaces:**
- Consumes: `api.gallery.list`, `convexServer`, `PageHero`, `CtaBand`.

- [ ] **Step 1: Add `/gallery/` to `ROUTES`**

```ts
{
  path: "/gallery/",
  title: "Door Gallery | Recent Installations Across Hertfordshire | Hertfordshire Doors",
  description:
    "Unleash your creativity with a front door from Hertfordshire Doors. Transform your home with some of the best options in doors.",
  h1: "Doors we've recently fitted",
},
```

- [ ] **Step 2: Create `app/gallery/page.tsx`**

```tsx
import Image from "next/image";
import { routeMeta } from "@/lib/routes";
import { convexServer } from "@/lib/convexServer";
import { api } from "@/convex/_generated/api";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = routeMeta("/gallery/");
export const revalidate = 3600;

export default async function GalleryPage() {
  const items = await convexServer().query(api.gallery.list, {});

  const galleryLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Hertfordshire Doors installation gallery",
    url: `${SITE.url}/gallery/`,
    image: items.map((i) => `${SITE.url}${i.image}`),
  };

  return (
    <>
      <PageHero
        eyebrow="Recent work"
        title={<>Doors we&apos;ve recently fitted</>}
        lede="View some of our recently installed doors across Hertfordshire and beyond."
        crumbs={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery/" }]}
      />
      <JsonLd data={galleryLd} />
      <div className="mx-auto max-w-[1280px] columns-2 gap-5 px-[clamp(20px,5vw,56px)] py-16 md:columns-3 lg:columns-4 [&>figure]:mb-5 [&>figure]:break-inside-avoid">
        {items.map((it) => (
          <figure key={it.image} className="overflow-hidden rounded-xl border border-line bg-ink-2">
            <Image
              src={it.image}
              alt={it.alt}
              width={it.width}
              height={it.height}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="w-full transition-transform duration-700 ease-(--ease-soft) hover:scale-105"
            />
          </figure>
        ))}
      </div>
      <CtaBand source="gallery" />
    </>
  );
}
```

- [ ] **Step 3: Run gates** — `npm run test:e2e` green; open `/gallery/` and confirm 22 images render in a masonry layout with no layout shift.

- [ ] **Step 4: Commit**

```bash
git add app lib
git commit -m "feat: gallery page fed from Convex with ImageGallery JSON-LD"
```

---

### Task 14: Static utility pages — brochures, privacy policy, door designer, 404

**Files:**
- Create: `app/brochures/page.tsx`, `app/privacy-policy/page.tsx`, `app/door-designer/page.tsx`, `app/not-found.tsx`, `content/privacy.ts`
- Modify: `lib/routes.ts` (3 entries)

**Interfaces:**
- Consumes: `PageHero`, `CtaBand`, `Button`.

- [ ] **Step 1: Add the 3 `ROUTES` entries**

```ts
{ path: "/brochures/", title: "Door Brochures | Avantal, Endurance, Homeframe & More | Hertfordshire Doors", description: "Download our door brochures and gain access to the latest information on design trends, new products, and cost-saving solutions!", h1: "Explore the possibilities from the best brands" },
{ path: "/privacy-policy/", title: "Privacy Policy | Hertfordshire Doors", description: "Privacy Policy for the Hertfordshire Doors website.", h1: "Privacy Policy" },
{ path: "/door-designer/", title: "Design Your Door Online | Door Designer | Hertfordshire Doors", description: "Design your perfect composite door online — pick the style, colour, glazing and hardware, and see exactly how it will look. Supplied and fitted across Hertfordshire.", h1: "Design your door" },
```

- [ ] **Step 2: Create `app/brochures/page.tsx`** — `PageHero` (eyebrow "Brochures", title "Explore the possibilities from the best brands", lede ported from `archive/brochures/index.html`, crumbs Home → Brochures), then a card grid of the six brochures, then `CtaBand source="brochures"`:

```tsx
const BROCHURES = [
  { name: "Avantal", pdf: "/pdfs/Avantal_Brochure_2022_Amend.pdf" },
  { name: "Endurance", pdf: "/pdfs/2024-Endurance-Door-Brochure-1.pdf" },
  { name: "Homeframe", pdf: "/pdfs/HomeFrame-Brochure-2025.pdf" },
  { name: "REHAU", pdf: "/pdfs/REHAU-Windows-Doors-Conservatories.pdf" },
  { name: "Patiomaster", pdf: "/pdfs/Patio-Master-Sliding-Door-Brochure.pdf" },
  { name: "ORIGIN", pdf: "/pdfs/ORIGIN-BI-FOLDING-DOORS.pdf" },
];
```

Each card: brand name in `font-display`, a "Download brochure (PDF)" link with `target="_blank" rel="noopener"`, plus the per-brand blurb ported verbatim from the archive page. Include the "Don't know where to start?" section from the archive above the CtaBand.

- [ ] **Step 3: Create `content/privacy.ts` + `app/privacy-policy/page.tsx`** — port the privacy policy text verbatim from `archive/privacy-policy/index.html` into `PRIVACY: ContentSection[]`, render with `PageHero` (eyebrow "Legal", title "Privacy Policy", crumbs Home → Privacy Policy) and the same section renderer pattern as About. No CtaBand.

- [ ] **Step 4: Create `app/door-designer/page.tsx`** — the empty shell for Daniel's ported designer:

```tsx
import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";

export const metadata = routeMeta("/door-designer/");

export default function DoorDesignerPage() {
  return (
    <>
      <PageHero
        eyebrow="Door Designer"
        title={<>Design your door</>}
        lede="Pick the style, colour, glazing and hardware — and see exactly how your new door will look before you commit."
        crumbs={[{ name: "Home", path: "/" }, { name: "Door Designer", path: "/door-designer/" }]}
      />
      {/* Designer mount point — Daniel's WordPress-plugin port lands here before launch */}
      <section id="door-designer-root" className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,56px)] py-16" />
      <QuoteSection sourcePage="/door-designer/" />
    </>
  );
}
```

- [ ] **Step 5: Create `app/not-found.tsx`**

```tsx
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <Eyebrow center>404</Eyebrow>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.02]">This door doesn&apos;t exist</h1>
      <p className="mt-6 max-w-md text-cream-dim">The page you&apos;re after has moved or never was. Try one of these instead.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/gallery/" variant="ghost">Browse the gallery</Button>
        <Button href="/contact-us/" variant="ghost">Contact us</Button>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run gates** — `npm test && npm run test:e2e` (all 16 routes now covered); manually hit `/nonsense/` → styled 404.

- [ ] **Step 7: Commit**

```bash
git add app content lib
git commit -m "feat: brochures, privacy policy, door-designer shell, custom 404"
```

---

### Task 15: Sitemap, robots, analytics wiring

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `lib/__tests__/routes.test.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `ROUTES`, `SITE`; `NEXT_PUBLIC_GA_ID` env var (GA4 measurement ID — get from Daniel; skip gracefully if unset).

- [ ] **Step 1: Write the failing completeness test** — `lib/__tests__/routes.test.ts`

```ts
import { describe, it, expect } from "vitest";
import { ROUTES } from "../routes";

const EXPECTED = [
  "/", "/about/", "/contact-us/", "/locations/", "/gallery/", "/brochures/",
  "/privacy-policy/", "/thank-you/", "/door-designer/",
  "/composite-front-doors-aylesbury/", "/composite-front-doors-bovingdon/",
  "/composite-front-doors-hempstead/", "/composite-front-doors-st-albans/",
  "/composite-front-doors-tring/", "/front-doors-replacement-berkhamsted/",
  "/front-doors-watford/",
];

describe("ROUTES manifest", () => {
  it("contains exactly the 16 launch routes", () => {
    expect(ROUTES.map((r) => r.path).sort()).toEqual([...EXPECTED].sort());
  });
  it("every path has a trailing slash and unique title", () => {
    for (const r of ROUTES) expect(r.path.endsWith("/")).toBe(true);
    expect(new Set(ROUTES.map((r) => r.title)).size).toBe(ROUTES.length);
  });
});
```

Run: `npm test` — Expected: PASS if Tasks 7–14 added every entry; FAIL pinpoints any missing route (fix before continuing).

- [ ] **Step 2: Create `app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.filter((r) => !r.noindex).map((r) => ({
    url: `${SITE.url}${r.path}`,
    changeFrequency: r.path === "/" ? "weekly" : "monthly",
    priority: r.path === "/" ? 1 : 0.7,
  }));
}
```

- [ ] **Step 3: Create `app/robots.ts`**

```ts
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
```

- [ ] **Step 4: Wire analytics into `app/layout.tsx`** — add inside `<body>` after `<Footer />`:

```tsx
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
// ...
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
        <Analytics />
        <SpeedInsights />
```

- [ ] **Step 5: Verify**

Run: `npm run build && npx next start -p 3111` then `curl -s http://localhost:3111/sitemap.xml` and `curl -s http://localhost:3111/robots.txt`
Expected: sitemap has 15 URLs (no `/thank-you/`), all `https://hertfordshiredoors.co.uk/...` with trailing slashes; robots points at the sitemap. `npm run test:e2e` still green.

- [ ] **Step 6: Commit**

```bash
git add app lib
git commit -m "feat: sitemap, robots, GA4 + Vercel Analytics wiring"
```

---

### Task 16: Ship — GitHub, Vercel preview, parity + performance checks

**Files:**
- Create: `scripts/parity-check.sh`
- Modify: none

**Interfaces:**
- Consumes: everything. Produces: a reviewable Vercel preview URL for Daniel.

- [ ] **Step 1: Full local gate**

Run: `npm test && npm run test:e2e && npm run lint`
Expected: all green.

- [ ] **Step 2: Create `scripts/parity-check.sh`** (live-site URL parity)

```bash
#!/usr/bin/env bash
# Compare live WordPress sitemap URLs against the new ROUTES manifest.
set -euo pipefail
LIVE=$(curl -sL https://hertfordshiredoors.co.uk/sitemap_index.xml || true)
if ! echo "$LIVE" | grep -q "<loc>"; then
  LIVE=$(curl -sL https://hertfordshiredoors.co.uk/sitemap.xml)
fi
echo "$LIVE" | grep -oE "<loc>[^<]+</loc>" | sed -E 's#</?loc>##g' > /tmp/live-urls.txt
# WordPress sitemap indexes nest; fetch children if needed
if grep -q "sitemap" /tmp/live-urls.txt; then
  : > /tmp/live-pages.txt
  while read -r sm; do
    curl -sL "$sm" | grep -oE "<loc>[^<]+</loc>" | sed -E 's#</?loc>##g' >> /tmp/live-pages.txt
  done < /tmp/live-urls.txt
  mv /tmp/live-pages.txt /tmp/live-urls.txt
fi
echo "--- live URLs not present in new ROUTES (should be empty or explained): ---"
grep -vE "\.(jpg|jpeg|png|pdf|xml)" /tmp/live-urls.txt | sed 's#https://hertfordshiredoors.co.uk##' | sort -u | while read -r p; do
  grep -q "\"$p\"" lib/routes.ts || echo "MISSING: $p"
done
```

Run: `bash scripts/parity-check.sh`
Expected: no `MISSING:` lines (or each one explained and signed off by Daniel — e.g. old tag/author archives WordPress auto-generates can 404-with-style or be added as redirects in `next.config.ts`).

- [ ] **Step 3: Push to GitHub**

```bash
git add scripts && git commit -m "chore: live-site parity check script"
gh repo create hertfordshiredoors --private --source . --push
```

- [ ] **Step 4: Provision Convex production + Vercel**

```bash
npx convex deploy
npx convex env set RESEND_API_KEY <key> --prod
npx convex run seed:run --prod
```

Then create the Vercel project (`npx vercel link` → new project from the GitHub repo, or via dashboard), and set env vars for Production + Preview: `NEXT_PUBLIC_CONVEX_URL` (prod Convex URL), `CONVEX_DEPLOY_KEY` (from Convex dashboard, for CI builds), `NEXT_PUBLIC_GA_ID` (from Daniel's GA4 property). Set the build command to `npx convex deploy --cmd 'npm run build'` per Convex's Vercel guide.

- [ ] **Step 5: Deploy preview and verify**

```bash
npx vercel
```

Expected: preview URL serves all 16 routes. Manually verify on the preview: quote form end-to-end (row in Convex prod dashboard + email received if Resend key set), designer CTAs navigate to `/door-designer/`, responsive pass at 375/768/1280/1440, `sitemap.xml` + `robots.txt`.

- [ ] **Step 6: Performance + rich results**

Run Lighthouse (mobile) against the preview for `/`, one town page, `/gallery/`: Performance ≥ 90, SEO ≥ 95, no CLS above 0.02. Paste `/` into Google's Rich Results Test: LocalBusiness detected, no errors.

- [ ] **Step 7: Hand off to Daniel (manual, not automated)**

Remaining launch steps for Daniel: port the door designer into `/door-designer/`, add the custom domain to Vercel + switch DNS (keep WordPress hosting until verified), configure www→apex redirect in Vercel domains, verify Resend domain for `enquiries@hertfordshiredoors.co.uk`, submit the sitemap in GSC, re-pull GSC ~4 weeks post-launch to verify the F1 CTR fix.

- [ ] **Step 8: Final commit**

```bash
git add -A
git commit -m "chore: deployment configuration and parity verification"
git push
```
