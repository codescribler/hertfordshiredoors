import { routeMeta } from "@/lib/routes";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";

export const metadata = routeMeta("/door-designer/");

export default function DoorDesignerPage() {
  return (
    <>
      <PageHero
        eyebrow="Door Designer"
        title={<>Design your door</>}
        lede="Pick the style, colour, glazing and hardware — and see exactly how your new door will look before you commit."
        crumbs={[{ name: "Home", path: "/" }, { name: "Door Designer", path: "/door-designer/" }]}
      />
      {/* Designer mount point — Daniel's WordPress-plugin port lands here before launch */}
      <section id="door-designer-root" className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,56px)] py-16" />
      <QuoteSection sourcePage="/door-designer/" />
    </>
  );
}
