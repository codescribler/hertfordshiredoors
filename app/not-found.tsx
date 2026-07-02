import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <Eyebrow center>404</Eyebrow>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.02]">This door doesn&apos;t exist</h1>
      <p className="mt-6 max-w-md text-cream-dim">The page you&apos;re after has moved or never was. Try one of these instead.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/gallery/" variant="ghost">Browse the gallery</Button>
        <Button href="/contact-us/" variant="ghost">Contact us</Button>
      </div>
    </section>
  );
}
