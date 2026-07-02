import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata = routeMeta("/contact-us/");

const CARDS = [
  { label: "Call", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  {
    label: "Visit",
    value: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}`,
    href: "https://maps.google.com/?q=22b+Hyde+Lane,+Bovingdon,+HP3+0EG",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s talk</>}
        lede="Here's all our contact information. We'd love to talk."
        crumbs={[{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us/" }]}
      />
      <div className="mx-auto grid max-w-[1280px] gap-6 px-[clamp(20px,5vw,56px)] py-16 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <a href={c.href} className="block rounded-2xl border border-line bg-ink-2 p-7 transition-colors hover:border-brass/50">
              <span className="text-xs uppercase tracking-[0.22em] text-brass">{c.label}</span>
              <p className="mt-3 text-[15px]">{c.value}</p>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mx-auto max-w-3xl px-[clamp(20px,5vw,56px)] py-12 text-center">
        <p className="text-cream-dim">If you&apos;d prefer, send us a message and we&apos;ll get back to you as soon as possible!</p>
      </div>
      <QuoteSection sourcePage="/contact-us/" />
    </>
  );
}
