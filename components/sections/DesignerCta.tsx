"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { trackDesignerClick } from "@/lib/analytics";

export function DesignerCta({ source }: { source: string }) {
  return (
    <section className="relative overflow-hidden py-28 text-center">
      <Image src="/images/homeframe-Black-Door.jpg" alt="" fill sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto max-w-2xl px-6">
        <Reveal><Eyebrow light center>Try it yourself</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-light leading-[1.02]">Design your perfect door</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 text-cream-dim">
            Pick the style, colour, glazing and hardware — and see exactly how your new door will look before you commit. It only takes a few minutes.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8">
            <Button href={SITE.designerPath} size="lg" onClick={() => trackDesignerClick(source)}>
              Launch the Door Designer
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
