import { query } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => await ctx.db.query("galleryItems").withIndex("by_order").collect(),
});
