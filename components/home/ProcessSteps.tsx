import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    no: "01",
    title: "Design your door",
    body: "Use our online Door Designer to pick the style, colour, glass and hardware — or request a quote and we'll guide you through every option.",
  },
  {
    no: "02",
    title: "Free survey & quote",
    body: "We measure everything properly so your door fits perfectly first time, then give you a clear, fair, no-obligation quote.",
  },
  {
    no: "03",
    title: "Expert fitting",
    body: "Professional installation that respects your home. Then enjoy a beautiful, secure entrance every time you come home.",
  },
];

export function ProcessSteps() {
  return (
    <section id="process" className="px-[clamp(20px,5vw,56px)] py-24">
      <div className="mx-auto max-w-[1280px]">
        <Reveal><Eyebrow>03 — How it works</Eyebrow></Reveal>
        <Reveal delay={0.1}><SectionTitle>Three steps to a door<br />you&apos;ll love</SectionTitle></Reveal>
      </div>
      <ol className="mx-auto mt-14 grid max-w-[1280px] list-none gap-x-12 gap-y-10 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.no} className="border-t border-line pt-7">
            <Reveal delay={0.15 + i * 0.1}>
              <span className="block font-display text-[54px] leading-none font-light text-brass">{s.no}</span>
              <h3 className="mt-4.5 mb-3 font-display text-[25px] font-normal">{s.title}</h3>
              <p className="text-base text-cream-dim">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
