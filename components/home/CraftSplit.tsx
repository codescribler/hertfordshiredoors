import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

const STATS = [
  { value: "321+", label: "Happy homeowners" },
  { value: "4.9", label: "Checkatrade rating" },
  { value: "10+", label: "Years of doors" },
];

export function CraftSplit() {
  return (
    <section id="craft" className="bg-ink-2">
      <div className="mx-auto grid max-w-[1280px] items-center gap-x-16 gap-y-14 px-[clamp(20px,5vw,56px)] py-24 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg">
            <Image
              src="/images/Duck-Egg-blue-pentland.jpg"
              alt="Beautifully finished composite door fitted by Hertfordshire Doors"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 -bottom-4 rounded-lg bg-brass px-[22px] py-[18px] text-center text-[#1a160c] shadow-[0_20px_40px_-16px_rgba(0,0,0,.6)] lg:-right-[18px]">
            <strong className="block font-display text-[34px] leading-none">4.9</strong>
            <span className="text-[11px] tracking-[0.14em] uppercase">Checkatrade rated</span>
          </div>
        </Reveal>
        <div>
          <Reveal><Eyebrow>02 — Why homeowners choose us</Eyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Choosing a door shouldn&apos;t feel stressful</SectionTitle></Reveal>
          <Reveal delay={0.18}>
            <p className="mt-[18px] text-[16.5px] text-cream-dim">
              Hundreds of styles, confusing specs, and salespeople chasing commission — it&apos;s enough to put anyone off. Hertfordshire Doors was built on the belief there&apos;s a better way.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-[18px] text-[16.5px] text-cream-dim">
              We give you honest, straight advice, help you find a door you genuinely love within your budget, and manage your project from first enquiry to final fitting. No call centres. No pressure. Just local specialists who care about getting it right.
            </p>
          </Reveal>
          <div className="mt-[38px] flex flex-wrap gap-10">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.3 + i * 0.08}>
                <strong className="block font-display text-[42px] leading-none font-normal text-brass">{s.value}</strong>
                <span className="mt-1.5 block text-[13px] text-cream-dim">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
