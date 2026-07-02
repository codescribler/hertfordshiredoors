export type Bullet = string | { title: string; body: string };
export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: Bullet[];
  afterBullets?: string[];
};

export type LocationContent = {
  slug: string; // e.g. "composite-front-doors-tring" — must equal the live URL segment
  town: string; // e.g. "Tring"
  h1: string;
  lede: string; // first paragraph, verbatim from archive
  sections: ContentSection[]; // remaining body copy, verbatim from archive
};
