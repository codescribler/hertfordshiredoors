import type { LocationContent } from "../types";

// Copy ported verbatim from archive/composite-front-doors-tring/index.html — no summarising, no rewriting, no reordering.
// The archive's H1 paragraph doubles as the only copy under "Transform Your Tring Home..."; per the established
// dedupe convention (see commit 1ac73eb, content/about.ts), it is shown once as the lede and that heading is
// dropped rather than repeating the sentence. The "Why Tring Homeowners Choose Our Composite Doors" H2 wraps
// three h4+paragraph(+list) cards; those are represented here as their own sections (headed by the h4 text) so
// every paragraph and list item survives intact under the ContentSection/Bullet type — see task-12-report.md.
export const tring: LocationContent = {
  slug: "composite-front-doors-tring",
  town: "Tring",
  h1: "Composite Front Doors in Tring",
  lede:
    "Your front door makes the first impression of your home. It's also your family's first line of defence. At Hertfordshire Doors, we offer premium composite front doors in Tring that blend outstanding security with eye-catching style. Our doors are built to last, designed to impress, and engineered to protect.",
  sections: [
    {
      heading: "Design Your Perfect Door (in minutes)",
      paragraphs: [
        "Create, preview, and price your custom door in seconds — choose the style, colour, and glazing that fit your home perfectly.",
      ],
    },
    {
      heading: "Exceptional Security Features",
      paragraphs: [
        "Break-ins often target the front door. Our composite doors are virtually impenetrable. Each door features:",
      ],
      bullets: [
        "48mm solid timber core — significantly stronger than standard doors",
        "Multi-point locking systems with anti-snap cylinders",
        "Steel reinforcement in critical areas",
        "Tested to meet PAS 24 security standards",
      ],
      afterBullets: [
        "Unlike traditional timber doors that can weaken over time, our composite doors maintain their strength year after year. Your family deserves this peace of mind.",
      ],
    },
    {
      heading: "Superior Thermal Efficiency",
      paragraphs: [
        "Energy bills climbing? Our composite doors provide excellent insulation. The thermally-efficient core and weather-tight seals keep warmth in during winter and heat out during summer. Many customers report noticeable reductions in their energy bills after installation.",
      ],
    },
    {
      heading: "Stunning Designs for Every Tring Home",
      paragraphs: [
        "Your door should reflect your personal style. Browse our extensive range:",
      ],
      bullets: [
        "Classic designs with Georgian and Victorian influences",
        "Contemporary styles for modern homes",
        "Traditional country looks for period properties",
        "Over 20 colour options with realistic woodgrain textures",
        "Decorative glass patterns with various privacy levels",
      ],
      afterBullets: [
        "Each door is customizable with your choice of hardware in chrome, gold, black, or white finishes.",
      ],
    },
  ],
};
