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
  {
    path: "/locations/",
    title: "Areas We Cover | Door Fitting Across Hertfordshire | Hertfordshire Doors",
    description: "Hertfordshire Doors serves Tring, Aylesbury, Bovingdon, St Albans, Berkhamsted, Watford and Hemel Hempstead.",
    h1: "Serving Hertfordshire one door at a time",
  },
  {
    path: "/composite-front-doors-tring/",
    title: "Composite Front Doors Tring | Supplied & Fitted | Hertfordshire Doors",
    description: "Looking for composite front doors in Tring? Hertfordshire Doors offers high-quality, secure, and stylish replacement doors.",
    h1: "Composite Front Doors in Tring",
  },
  {
    path: "/composite-front-doors-aylesbury/",
    title: "Composite Front Doors Aylesbury | Supplied & Fitted | Hertfordshire Doors",
    description: "Get high-quality composite front doors in Aylesbury. Reliable front door replacement and suppliers from Hertfordshire Doors.",
    h1: "Composite Front Doors in Aylesbury",
  },
  {
    path: "/composite-front-doors-bovingdon/",
    title: "Composite Front Doors Bovingdon | Supplied & Fitted | Hertfordshire Doors",
    description: "Find premium composite front doors in Bovingdon. Trusted front door suppliers and replacements from Hertfordshire Doors.",
    h1: "Composite Front Doors in Bovingdon",
  },
  {
    path: "/composite-front-doors-st-albans/",
    title: "Composite Front Doors St Albans | Supplied & Fitted | Hertfordshire Doors",
    description: "Explore our exquisite collection of composite and front doors in St Albans from Hertfordshire Doors.",
    h1: "Composite Front Doors in St Albans",
  },
  {
    path: "/composite-front-doors-hempstead/",
    title: "Front Doors Hemel Hempstead | Composite Door Specialists | Hertfordshire Doors",
    description: "Discover our premium selection of composite and front doors in Hemel Hempstead. Hertfordshire Doors supplies and fits secure, stylish doors.",
    h1: "Composite & Front Doors in Hemel Hempstead",
  },
  {
    path: "/front-doors-replacement-berkhamsted/",
    title: "Front Door Replacement Berkhamsted | Composite Doors | Hertfordshire Doors",
    description: "Upgrade your home with our front door replacement service in Berkhamsted. Quality composite doors from Hertfordshire Doors.",
    h1: "Front Door Replacement in Berkhamsted",
  },
  {
    path: "/front-doors-watford/",
    title: "Front Doors Watford | Supplied & Fitted | Hertfordshire Doors",
    description: "Enhance your home's entrance with our front doors in Watford. Hertfordshire Doors offers quality doors from top brands.",
    h1: "Front Doors in Watford",
  },
  {
    path: "/gallery/",
    title: "Door Gallery | Recent Installations Across Hertfordshire | Hertfordshire Doors",
    description:
      "Unleash your creativity with a front door from Hertfordshire Doors. Transform your home with some of the best options in doors.",
    h1: "Doors we've recently fitted",
  },
  {
    path: "/brochures/",
    title: "Door Brochures | Avantal, Endurance, Homeframe & More | Hertfordshire Doors",
    description:
      "Download our door brochures and gain access to the latest information on design trends, new products, and cost-saving solutions!",
    h1: "Explore the possibilities from the best brands",
  },
  {
    path: "/privacy-policy/",
    title: "Privacy Policy | Hertfordshire Doors",
    description: "Privacy Policy for the Hertfordshire Doors website.",
    h1: "Privacy Policy",
  },
  {
    path: "/door-designer/",
    title: "Design Your Door Online | Door Designer | Hertfordshire Doors",
    description:
      "Design your perfect composite door online — pick the style, colour, glazing and hardware, and see exactly how it will look. Supplied and fitted across Hertfordshire.",
    h1: "Design your door",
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
