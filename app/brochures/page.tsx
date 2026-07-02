import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = routeMeta("/brochures/");

// Blurbs ported verbatim from archive/brochures/index.html — no summarising, no rewriting, no reordering.
const BROCHURES = [
  {
    name: "Avantal",
    pdf: "/pdfs/Avantal_Brochure_2022_Amend.pdf",
    blurb: "Avantal specialise in contemporary designs which meet the highest safety and security standards.",
  },
  {
    name: "Endurance",
    pdf: "/pdfs/2024-Endurance-Door-Brochure-1.pdf",
    blurb:
      "Endurance doors are all about safety, security AND style. Download the brochure then design your door online or request a quote to discuss your options.",
  },
  {
    name: "Homeframe",
    pdf: "/pdfs/HomeFrame-Brochure-2025.pdf",
    blurb:
      "Discover our GRP composite doors, blending style with security for the perfect addition to any home. Explore our brochure to find your ideal door style, colour, glass design, and accessories, suitable for any property, from classic terraced houses to contemporary developments.",
  },
  {
    name: "REHAU",
    pdf: "/pdfs/REHAU-Windows-Doors-Conservatories.pdf",
    blurb: "Whatever the style of your property, REHAU offer the right products to suit your home.",
  },
  {
    name: "Patiomaster",
    pdf: "/pdfs/Patio-Master-Sliding-Door-Brochure.pdf",
    blurb:
      "Choosing PatioMaster sliding doors enhances your living space with style, warmth, and brightness, tailored precisely to your lifestyle. Enjoy the peace of mind that comes with top-notch security, energy efficiency, and minimal maintenance. Our doors are custom-made to your specifications, ensuring quality, easy installation, and personalized design.",
  },
  {
    name: "ORIGIN",
    pdf: "/pdfs/ORIGIN-BI-FOLDING-DOORS.pdf",
    blurb:
      "Origin elevates your home with British-made, premium aluminium doors, available in bi-fold, French, or single styles, tailored to your preferences. Our bespoke doors not only enhance your home's aesthetics but also enrich your lifestyle, blending indoor and outdoor spaces seamlessly. With Origin, experience the beauty of longer days and warmer nights through a door that's more than an entryway — it's a gateway to a new way of living.",
  },
];

export default function BrochuresPage() {
  return (
    <>
      <PageHero
        eyebrow="Brochures"
        title={<>Explore the possibilities from the best brands</>}
        lede="Download our door brochures and gain access to the latest information on design trends, new products, and cost-saving solutions!"
        crumbs={[{ name: "Home", path: "/" }, { name: "Brochures", path: "/brochures/" }]}
      />
      <div className="mx-auto grid max-w-[1280px] gap-6 px-[clamp(20px,5vw,56px)] py-20 md:grid-cols-2 lg:grid-cols-3">
        {BROCHURES.map((b, i) => (
          <Reveal key={b.name} delay={i * 0.06} className="flex flex-col rounded-2xl border border-line bg-ink-2 p-7">
            <h2 className="font-display text-xl font-light">{b.name}</h2>
            <p className="mt-3 flex-1 text-[15px] text-cream-dim">{b.blurb}</p>
            <a
              href={b.pdf}
              target="_blank"
              rel="noopener"
              className="mt-5 text-sm font-medium uppercase tracking-[0.14em] text-brass hover:text-brass-soft"
            >
              Download brochure (PDF)
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] pb-20 text-center">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light">Don&apos;t know where to start?</h2>
        <p className="mt-5 text-cream-dim">
          Not sure which door is right for you? Use our online Door Designer to see your options come to life — or
          request a quote and our friendly team will help you find your perfect door. No pushy sales talk, ever.
        </p>
      </div>
      <CtaBand source="brochures" />
    </>
  );
}
