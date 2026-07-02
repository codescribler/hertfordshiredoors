import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="border-b border-line bg-ink-2 px-[clamp(20px,5vw,56px)] pt-36 pb-16">
      <div className="mx-auto max-w-[1280px]">
        <Reveal immediate><Breadcrumbs crumbs={crumbs} /></Reveal>
        <Reveal immediate delay={0.08}><div className="mt-8"><Eyebrow>{eyebrow}</Eyebrow></div></Reveal>
        <Reveal immediate delay={0.16}>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.05] tracking-[-0.01em] [&_em]:text-brass [&_em]:font-normal">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal immediate delay={0.24}>
            <p className="mt-6 max-w-2xl text-lg text-cream-dim">{lede}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
