// @vitest-environment edge-runtime
import { describe, it, expect } from "vitest";
import { convexTest } from "convex-test";
import { ConvexError } from "convex/values";
import schema from "./schema";
import { api } from "./_generated/api";

const valid = {
  name: "Jane Doe",
  phone: "07700 900123",
  email: "jane@example.com",
  message: "New front door please",
  sourcePage: "/",
};

const modules = import.meta.glob("./**/*.ts");

describe("enquiries.submit", () => {
  it("stores a valid enquiry", async () => {
    const t = convexTest(schema, modules);
    const res = await t.mutation(api.enquiries.submit, valid);
    expect(res.ok).toBe(true);
    const rows = await t.run(async (ctx) => await ctx.db.query("enquiries").collect());
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe("new");
  });

  it("rejects a bad email", async () => {
    const t = convexTest(schema, modules);
    await expect(
      t.mutation(api.enquiries.submit, { ...valid, email: "not-an-email" })
    ).rejects.toThrow(ConvexError);
  });

  it("honeypot swallows bots without storing", async () => {
    const t = convexTest(schema, modules);
    const res = await t.mutation(api.enquiries.submit, { ...valid, company: "Acme" });
    expect(res.ok).toBe(true);
    const rows = await t.run(async (ctx) => await ctx.db.query("enquiries").collect());
    expect(rows).toHaveLength(0);
  });

  it("rate-limits the 6th enquiry from one email in an hour", async () => {
    const t = convexTest(schema, modules);
    for (let i = 0; i < 5; i++) await t.mutation(api.enquiries.submit, valid);
    await expect(t.mutation(api.enquiries.submit, valid)).rejects.toThrow(ConvexError);
  });
});
