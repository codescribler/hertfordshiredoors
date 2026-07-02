import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT } from "@/content/about";

export const metadata = routeMeta("/about/");

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>You deserve a front door you&apos;re proud of — <em>without the pushy sales</em></>}
        lede={ABOUT.lede}
        crumbs={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about/" }]}
      />
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] py-20">
        {ABOUT.sections.map((s, i) => (
          <Reveal key={s.heading} delay={i * 0.05} className="mb-14">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">{s.heading}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="mt-5 text-cream-dim">{p}</p>
            ))}
            {s.bullets && (
              <ul className="mt-5 list-none space-y-3">
                {s.bullets.map((b) => {
                  const item = typeof b === "string" ? { title: null, body: b } : b;
                  return (
                    <li key={item.body} className="flex gap-3 text-cream-dim">
                      <span className="text-brass">—</span>
                      <span>
                        {item.title && <strong className="font-medium text-cream">{item.title}. </strong>}
                        {item.body}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
      <CtaBand source="about" />
    </>
  );
}
