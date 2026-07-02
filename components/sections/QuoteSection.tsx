import { SITE } from "@/lib/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteForm } from "@/components/forms/QuoteForm";

export function QuoteSection({ sourcePage }: { sourcePage: string }) {
  return (
    <section id="quote" className="mx-auto grid max-w-[1280px] gap-14 px-[clamp(20px,5vw,56px)] py-24 lg:grid-cols-2">
      <div>
        <Reveal><Eyebrow>Prefer to talk it through?</Eyebrow></Reveal>
        <Reveal delay={0.1}><SectionTitle>Request your<br />free quote</SectionTitle></Reveal>
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-md text-cream-dim">
            Leave your details and we&apos;ll get back to you for a friendly, no-pressure chat about your new door.
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <ul className="mt-8 flex flex-col gap-3 text-[15px]">
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Call</span><a href={SITE.phoneHref} className="hover:text-brass">{SITE.phoneDisplay}</a></li>
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Email</span><a href={`mailto:${SITE.email}`} className="hover:text-brass">{SITE.email}</a></li>
            <li><span className="mr-3 text-xs uppercase tracking-[0.18em] text-brass">Visit</span>{SITE.address.street}, {SITE.address.locality}, {SITE.address.region}, {SITE.address.postcode}</li>
          </ul>
        </Reveal>
      </div>
      <Reveal delay={0.2} className="rounded-2xl border border-line bg-ink-2 p-8">
        <QuoteForm sourcePage={sourcePage} />
      </Reveal>
    </section>
  );
}
