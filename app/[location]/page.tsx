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
              <ul className="mt-5 list-none space-y-3">
                {s.bullets.map((b) => {
                  const item = typeof b === "string" ? { title: null, body: b } : b;
                  return (
                    <li key={item.body} className="flex gap-3 text-cream-dim">
                      <span className="text-brass">—</span>
                      <span>
                        {item.title && <strong className="font-medium text-cream">{item.title}. </strong>}
                        {item.body}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
            {s.afterBullets?.map((p, j) => (
              <p key={`ab-${j}`} className="mt-5 text-cream-dim">{p}</p>
            ))}
          </Reveal>
        ))}
      </div>
      <DesignerCta source={`location:${loc.slug}`} />
      <CtaBand source={`location:${loc.slug}`} />
    </>
  );
}
