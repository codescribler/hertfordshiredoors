import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/AVANTAL.jpg"
          alt="Contemporary black composite front door with glazed panels and brushed-steel handle, fitted on a Hertfordshire home"
          fill
          priority
          sizes="100vw"
          className="object-cover motion-safe:animate-[kenburns_9s_var(--ease-soft)_both]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      </div>
      <div className="relative mx-auto w-full max-w-[1280px] px-[clamp(20px,5vw,56px)] pt-40 pb-24">
        <Reveal immediate><Eyebrow light>Hertfordshire &amp; Hemel Hempstead · Est. for over a decade</Eyebrow></Reveal>
        <h1 className="mt-5 font-display font-light leading-[1.02] tracking-[-0.01em] text-[clamp(2.6rem,6.5vw,5rem)]">
          <Reveal immediate delay={0.05}><span>{"Composite doors "}</span></Reveal>
          <Reveal immediate delay={0.18}><span>you&apos;ll be <em className="font-normal text-brass">proud</em> of</span></Reveal>
        </h1>
        <Reveal immediate delay={0.32}>
          <p className="mt-6 max-w-xl text-lg text-cream-dim">
            Beautiful, secure composite doors — front, back, french &amp; patio — designed with you and expertly fitted across Hertfordshire.
          </p>
        </Reveal>
        <Reveal immediate delay={0.44}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={SITE.designerPath} size="lg">Design your door</Button>
            <Button href="#quote" variant="ghost" size="lg">Request a quote</Button>
          </div>
        </Reveal>
        <Reveal immediate delay={0.56}>
          <div className="mt-9 flex flex-wrap items-center gap-4 text-sm text-cream-dim">
            <span><strong className="text-cream">4.9</strong> Checkatrade</span>
            <span className="size-1 rounded-full bg-brass" />
            <span><strong className="text-cream">321+</strong> happy homeowners</span>
            <span className="size-1 rounded-full bg-brass" />
            <span>No pushy sales</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
