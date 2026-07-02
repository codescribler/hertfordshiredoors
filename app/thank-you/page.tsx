import { routeMeta } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = routeMeta("/thank-you/");

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <Eyebrow center>Message received</Eyebrow>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.02]">Thank you</h1>
      <p className="mt-6 max-w-md text-cream-dim">
        We&apos;ve got your enquiry and will be in touch shortly. If it&apos;s urgent, call us on{" "}
        <a href={SITE.phoneHref} className="text-brass hover:text-brass-soft">{SITE.phoneDisplay}</a>.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/gallery/" variant="ghost">Browse the gallery</Button>
      </div>
    </section>
  );
}
