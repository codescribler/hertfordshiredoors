import type { Metadata } from "next";
import { SITE } from "./site";

export type RouteEntry = {
  path: string;
  title: string;
  description: string;
  h1: string;
  noindex?: boolean;
};

export const ROUTES: RouteEntry[] = [
  {
    path: "/thank-you/",
    title: "Thank You | Hertfordshire Doors",
    description: "Thank you for contacting Hertfordshire Doors. We'll be in touch shortly.",
    h1: "Thank you",
    noindex: true,
  },
];

export function routeMeta(path: string): Metadata {
  const r = ROUTES.find((x) => x.path === path);
  if (!r) throw new Error(`No ROUTES entry for ${path}`);
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: path },
    openGraph: { title: r.title, description: r.description, url: path, images: [SITE.ogImage] },
    ...(r.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
