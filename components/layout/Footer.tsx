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
