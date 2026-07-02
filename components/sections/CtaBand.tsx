"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { trackDesignerClick } from "@/lib/analytics";

export function CtaBand({ source }: { source: string }) {
  return (
    <section className="border-t border-line bg-ink-2 px-[clamp(20px,5vw,56px)] py-20 text-center">
      <Reveal>
        <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05]">
          Ready for a front door you&apos;ll be <em className="font-normal not-italic text-brass">proud</em> of?
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mx-auto mt-5 max-w-xl text-cream-dim">
          Design your door online in minutes, or request a free, no-obligation quote.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={SITE.designerPath} size="lg" onClick={() => trackDesignerClick(source)}>Design your door</Button>
          <Button href="/contact-us/" variant="ghost" size="lg">Request a quote</Button>
        </div>
      </Reveal>
    </section>
  );
}
