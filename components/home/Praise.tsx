import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

const QUOTES = [
  {
    text: "Brilliant service — the team at Hertfordshire Doors was professional and competitive on price. We bought an Endurance door and flag window and the quality is brilliant. Would definitely recommend and use again.",
    name: "Rupa",
    place: "Hertfordshire",
  },
  {
    text: "Hertfordshire Doors supplied and installed my lovely doors and windows. We received fantastic service and the quality is amazing.",
    name: "David Groom",
    place: "Hertfordshire",
  },
];

export function Praise() {
  return (
    <section className="bg-ink-2 px-[clamp(20px,5vw,56px)] py-24">
      <Reveal><Eyebrow center>Kind words</Eyebrow></Reveal>
      <Reveal delay={0.1}><SectionTitle center>Don&apos;t just take our word for it</SectionTitle></Reveal>
      <div className="mx-auto mt-[54px] grid max-w-[1040px] gap-x-12 gap-y-8 sm:grid-cols-2">
        {QUOTES.map((q, i) => (
          <Reveal key={q.name} delay={0.15 + i * 0.1}>
            <figure className="rounded-[10px] border border-line bg-ink-3 p-9">
              <div className="text-[15px] tracking-[0.16em] text-brass">★★★★★</div>
              <blockquote className="mt-5 mb-6 font-display text-[clamp(18px,2vw,22px)] leading-[1.5] font-light">
                {q.text}
              </blockquote>
              <figcaption className="flex flex-col gap-0.5 border-t border-line pt-[18px]">
                <strong className="font-semibold">{q.name}</strong>
                <span className="text-[13px] text-cream-dim">{q.place}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
