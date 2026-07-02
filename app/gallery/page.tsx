import Image from "next/image";
import { routeMeta } from "@/lib/routes";
import { convexServer } from "@/lib/convexServer";
import { api } from "@/convex/_generated/api";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = routeMeta("/gallery/");
export const revalidate = 3600;

export default async function GalleryPage() {
  const items = await convexServer().query(api.gallery.list, {});

  const galleryLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Hertfordshire Doors installation gallery",
    url: `${SITE.url}/gallery/`,
    image: items.map((i) => `${SITE.url}${i.image}`),
  };

  return (
    <>
      <PageHero
        eyebrow="Recent work"
        title={<>Doors we&apos;ve recently fitted</>}
        lede="View some of our recently installed doors across Hertfordshire and beyond."
        crumbs={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery/" }]}
      />
      <JsonLd data={galleryLd} />
      <div className="mx-auto max-w-[1280px] columns-2 gap-5 px-[clamp(20px,5vw,56px)] py-16 md:columns-3 lg:columns-4 [&>figure]:mb-5 [&>figure]:break-inside-avoid">
        {items.map((it) => (
          <figure key={it.image} className="overflow-hidden rounded-xl border border-line bg-ink-2">
            <Image
              src={it.image}
              alt={it.alt}
              width={it.width}
              height={it.height}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="w-full transition-transform duration-700 ease-(--ease-soft) hover:scale-105"
            />
          </figure>
        ))}
      </div>
      <CtaBand source="gallery" />
    </>
  );
}
