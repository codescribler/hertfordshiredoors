import { internalMutation } from "./_generated/server";

const DOORS = [
  { name: "Pentland Classic", tag: "Duck Egg Blue", image: "/images/Duck-Egg-blue-pentland.jpg", alt: "Duck egg blue Pentland composite door beneath a timber porch", order: 1, featured: true },
  { name: "Endurance", tag: "Postbox Red", image: "/images/Endurance-RED.jpg", alt: "Vibrant red Endurance composite front door framed by climbing roses", order: 2, featured: true },
  { name: "Country Collection", tag: "Abbott", image: "/images/Country-Abbott-Duck-Egg-Blue-1.jpg", alt: "Elegant duck egg blue front door on a contemporary home with topiary", order: 3, featured: true, tall: true },
  { name: "Blackthorne", tag: "Stable Door", image: "/images/BLACKTHORNE.jpg", alt: "Charcoal country-style Blackthorne stable door", order: 4, featured: true },
  { name: "Homeframe", tag: "Modern Black", image: "/images/homeframe-Black-Door.jpg", alt: "Modern black Homeframe door with full-height glazed side panels", order: 5, featured: true },
  { name: "Homeframe", tag: "Heritage Pink", image: "/images/HOMEFRAME-DOOR.jpg", alt: "Pink Homeframe door set in a Cotswold stone house", order: 6, featured: true },
];

const GALLERY = [
  { image: "/images/Pic-Linsey-Youell-cleeve-Racing-Green-Bullion-Pewter.2-225x300.jpeg", alt: "Racing Green door", width: 225, height: 300 },
  { image: "/images/Pearl-Grey-Endurance-Door-240x300.jpg", alt: "Pearl Grey Endurance door", width: 240, height: 300 },
  { image: "/images/MAYON-BLACK-GRAPHITE-SANDBLAST-WITH-NUMERAL-240x300.jpg", alt: "Mayon Black door", width: 240, height: 300 },
  { image: "/images/Lisa-Etna-Anth-Iris-Chrome-out-225x300.jpeg", alt: "Etna Anthracite door", width: 225, height: 300 },
  { image: "/images/Clare-Cream-Bronze-Buillion-Glazing-225x300.jpg", alt: "Cream Bronze door", width: 225, height: 300 },
  { image: "/images/Dan-Kite-ORIGIN-Bi-folding-door-picture-300x300.jpg", alt: "Bi-folding doors in Hertfordshire", width: 300, height: 300 },
  { image: "/images/Dave-Endurance-door-picture-225x300.jpg", alt: "Front door in Hertfordshire", width: 225, height: 300 },
  { image: "/images/Rob-endurance-door-picture-195x300.jpg", alt: "Replacement front door", width: 195, height: 300 },
  { image: "/images/Tracey-Britton-French-doors-with-side-panel-picture-300x300.jpg", alt: "REHAU uPVC French doors", width: 300, height: 300 },
  { image: "/images/REHAU-uPVC-door-300x215.jpg", alt: "REHAU uPVC door", width: 300, height: 215 },
  { image: "/images/Classic-Pentland-Pearl-Grey-225x300.jpg", alt: "Classic Pentland Pearl Grey", width: 225, height: 300 },
  { image: "/images/Country-Tyree--300x225.jpg", alt: "Country Tyree door", width: 300, height: 225 },
  { image: "/images/Cheung-2-225x300.jpeg", alt: "Installed door", width: 225, height: 300 },
  { image: "/images/ARUBA-VIOLET-300x300.jpg", alt: "Aruba Violet door", width: 300, height: 300 },
  { image: "/images/Mayon-Irish-Oak-300x247.jpg", alt: "Mayon Irish Oak", width: 300, height: 247 },
  { image: "/images/Autumn-7-scaled-1-200x300.jpg", alt: "Autumn door", width: 200, height: 300 },
  { image: "/images/endurance-210x300.png", alt: "Endurance door", width: 210, height: 300 },
  { image: "/images/CHIMERA-HALLMARK-PEACOCK-BLUE-SANDBLAST-GRAPHITE-240x300.jpg", alt: "Chimera Peacock Blue door", width: 240, height: 300 },
  { image: "/images/Jim-Preston-Homeframe-pic-2-225x300.jpeg", alt: "Homeframe door", width: 225, height: 300 },
  { image: "/images/Alexandra-Couzins-Etna-sage-gold-hardware-Gracia-Glazing-225x300.jpeg", alt: "Etna sage door", width: 225, height: 300 },
  { image: "/images/Ian-Bleakey-Endurace-door-pic-2-300x300.jpg", alt: "Endurance door installation", width: 300, height: 300 },
  { image: "/images/PIC-Brian-Endurance-and-arched-window-225x300.jpeg", alt: "Endurance door with arched window", width: 225, height: 300 },
];

export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    if (!(await ctx.db.query("doors").first())) {
      for (const d of DOORS) await ctx.db.insert("doors", d);
    }
    if (!(await ctx.db.query("galleryItems").first())) {
      let order = 1;
      for (const g of GALLERY) await ctx.db.insert("galleryItems", { ...g, order: order++ });
    }
    return "seeded";
  },
});
