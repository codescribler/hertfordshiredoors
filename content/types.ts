export type Bullet = string | { title: string; body: string };
export type ContentSection = { heading: string; paragraphs: string[]; bullets?: Bullet[] };
