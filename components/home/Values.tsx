import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

const VALUES = [
  {
    no: "01",
    title: "A warmer home",
    body: "No more draughts or cold hallways. A modern composite door keeps the warmth in — and your heating bills down.",
  },
  {
    no: "02",
    title: "Peace of mind",
    body: "Secured by Design locks and reinforced frames mean you can sleep soundly knowing your family is safe.",
  },
  {
    no: "03",
    title: "Kerb appeal",
    body: "A beautiful front door transforms how your whole home feels. Expect compliments from the neighbours.",
  },
];

export function Values() {
  return (
    <section className="bg-paper px-[clamp(20px,5vw,56px)] py-24 text-ink-text">
      <Reveal><Eyebrow center>What the right door changes</Eyebrow></Reveal>
      <Reveal delay={0.1}><SectionTitle center>More than an entrance</SectionTitle></Reveal>
      <div className="mx-auto mt-[54px] grid max-w-[1280px] gap-x-12 gap-y-10 sm:grid-cols-3">
        {VALUES.map((v, i) => (
          <Reveal key={v.no} delay={0.15 + i * 0.1} className="border-t border-line-dark pt-[26px]">
            <div className="font-display text-[15px] tracking-[0.1em] text-[#a9803a]">{v.no}</div>
            <h3 className="mt-3.5 mb-3 font-display text-[26px] font-normal">{v.title}</h3>
            <p className="text-base text-ink-text-dim">{v.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
