import type { ContentSection } from "./types";

// Copy ported verbatim from archive/about/index.html — no summarising, no rewriting, no reordering.
export const ABOUT: { lede: string; sections: ContentSection[] } = {
  lede:
    "You've probably looked at a few door companies already. And if you're anything like most of our customers, you've found the whole thing overwhelming — hundreds of styles, confusing jargon, and salespeople who care more about hitting their targets than helping you find the right door.",
  sections: [
    {
      heading: "Buying a new front door shouldn't be stressful",
      paragraphs: [
        "You've probably looked at a few door companies already. And if you're anything like most of our customers, you've found the whole thing overwhelming — hundreds of styles, confusing jargon, and salespeople who care more about hitting their targets than helping you find the right door.",
        "That's exactly why Hertfordshire Doors exists.",
      ],
    },
    {
      heading: "A better way to buy a door",
      paragraphs: [
        "We started Hertfordshire Doors because we were frustrated by how the big national companies treat their customers — overpriced products, high-pressure sales tactics, and no personal service once they've got your money.",
        "We believe you deserve straight, honest advice from people who genuinely love designing doors. We'll help you find the perfect door for your home that fits your budget and is both secure and stylish. No call centres, no pressure — just local specialists who care.",
      ],
    },
    {
      heading: "A personal service from start to finish",
      paragraphs: [],
      bullets: [
        "Honest, Expert Advice: We help you navigate the options and find a door you love — without the jargon or the hard sell.",
        "Professional Site Survey: No guesswork. Our experienced team measures everything properly so your door fits perfectly first time.",
        "Expert Fitting: Our fitters are highly recommended professionals who treat your home with respect and leave everything spotless.",
      ],
    },
  ],
};
