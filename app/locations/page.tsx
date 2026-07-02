import Link from "next/link";
import { routeMeta } from "@/lib/routes";
import { LOCATIONS } from "@/content/locations";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = routeMeta("/locations/");

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas we cover"
        title="Serving Hertfordshire one door at a time"
        lede="Hertfordshire Doors serves Tring, Aylesbury, Bovingdon, St Albans, Berkhamsted, Watford and Hemel Hempstead."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations/" },
        ]}
      />
      <div className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,56px)] py-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc, i) => (
            <Reveal key={loc.slug} delay={i * 0.05} className="border-t border-line pt-[26px]">
              <Link href={`/${loc.slug}/`} className="group block">
                <h2 className="font-display text-[26px] font-normal transition-colors group-hover:text-brass">{loc.town}</h2>
                <p className="mt-3.5 text-base text-cream-dim">{loc.h1}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <CtaBand source="locations" />
    </>
  );
}
