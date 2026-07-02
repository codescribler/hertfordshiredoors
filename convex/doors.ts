import { query } from "./_generated/server";

export const listFeatured = query({
  args: {},
  handler: async (ctx) =>
    (await ctx.db.query("doors").withIndex("by_order").collect())
      .filter((d) => d.featured)
      .sort((a, b) => a.order - b.order),
});
