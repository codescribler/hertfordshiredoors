import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  enquiries: defineTable({
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.optional(v.string()),
    sourcePage: v.string(),
    status: v.union(v.literal("new"), v.literal("contacted"), v.literal("closed")),
  }).index("by_email", ["email"]),
  doors: defineTable({
    name: v.string(),
    tag: v.string(),
    image: v.string(),
    alt: v.string(),
    order: v.number(),
    featured: v.boolean(),
    tall: v.optional(v.boolean()),
  }).index("by_order", ["order"]),
  galleryItems: defineTable({
    image: v.string(),
    alt: v.string(),
    width: v.number(),
    height: v.number(),
    caption: v.optional(v.string()),
    town: v.optional(v.string()),
    doorType: v.optional(v.string()),
    order: v.number(),
  }).index("by_order", ["order"]),
});
