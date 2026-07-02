import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PRIVACY } from "@/content/privacy";

export const metadata = routeMeta("/privacy-policy/");

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Privacy Policy</>}
        crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy/" }]}
      />
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] py-20">
        {PRIVACY.map((s, i) => (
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
    </>
  );
}
