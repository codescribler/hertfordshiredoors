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
