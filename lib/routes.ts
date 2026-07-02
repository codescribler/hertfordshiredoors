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
  {
    path: "/",
    title: "Composite Front Doors Hertfordshire | Supplied & Fitted | Hertfordshire Doors",
    description:
      "Beautiful, secure composite doors supplied and fitted across Hertfordshire and Hemel Hempstead — front, back, french and patio doors. Design yours online today.",
    h1: "Composite doors you'll be proud of",
  },
  {
    path: "/about/",
    title: "About Us | Composite Door Specialists | Hertfordshire Doors",
    description:
      "Hertfordshire Doors supplies and fits secure, stylish composite doors across Hertfordshire and Hemel Hempstead. Honest advice, fair prices, no pushy sales.",
    h1: "You deserve a front door you're proud of — without the pushy sales",
  },
  {
    path: "/contact-us/",
    title: "Contact Us | Composite Doors in Hertfordshire | Hertfordshire Doors",
    description:
      "Contact Hertfordshire Doors in Bovingdon. Call us on 07786 556885, email hello@hertfordshiredoors.co.uk, or send a message about your new door.",
    h1: "Let's talk",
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
