import { mutation, internalAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { v, ConvexError } from "convex/values";

export const submit = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.optional(v.string()),
    sourcePage: v.string(),
    company: v.optional(v.string()), // honeypot
  },
  handler: async (ctx, args) => {
    if (args.company) return { ok: true as const }; // bot: pretend success, store nothing
    const name = args.name.trim();
    const phone = args.phone.trim();
    const email = args.email.trim().toLowerCase();
    if (!name || name.length > 200) throw new ConvexError("Please tell us your name.");
    if (!/^[0-9+()\s-]{7,20}$/.test(phone)) throw new ConvexError("Please enter a valid phone number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
      throw new ConvexError("Please enter a valid email address.");
    const hourAgo = Date.now() - 3_600_000;
    const recent = await ctx.db
      .query("enquiries")
      .withIndex("by_email", (q) => q.eq("email", email))
      .filter((q) => q.gt(q.field("_creationTime"), hourAgo))
      .collect();
    if (recent.length >= 5)
      throw new ConvexError("Too many enquiries from this address — please call us on 07786 556885.");
    await ctx.db.insert("enquiries", {
      name,
      phone,
      email,
      message: args.message?.trim() || undefined,
      sourcePage: args.sourcePage,
      status: "new",
    });
    await ctx.scheduler.runAfter(0, internal.enquiries.sendEmail, {
      name, phone, email, message: args.message?.trim() ?? "", sourcePage: args.sourcePage, attempt: 1,
    });
    return { ok: true as const };
  },
});

export const sendEmail = internalAction({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    message: v.string(),
    sourcePage: v.string(),
    attempt: v.number(),
  },
  handler: async (ctx, a) => {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      console.error("RESEND_API_KEY not set — enquiry saved but email not sent");
      return;
    }
    let res: Response;
    try {
      res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Hertfordshire Doors <enquiries@hertfordshiredoors.co.uk>",
          to: ["hello@hertfordshiredoors.co.uk"],
          reply_to: a.email,
          subject: `New website enquiry from ${a.name}`,
          text: [
            `Name: ${a.name}`,
            `Phone: ${a.phone}`,
            `Email: ${a.email}`,
            `Page: ${a.sourcePage}`,
            "",
            a.message || "(no message)",
          ].join("\n"),
        }),
      });
    } catch (err) {
      if (a.attempt < 3) {
        await ctx.scheduler.runAfter(60_000 * a.attempt, internal.enquiries.sendEmail, {
          ...a, attempt: a.attempt + 1,
        });
      }
      throw new Error(`Resend fetch failed (attempt ${a.attempt}): ${err instanceof Error ? err.message : String(err)}`);
    }
    if (!res.ok) {
      const body = await res.text();
      if (a.attempt < 3) {
        await ctx.scheduler.runAfter(60_000 * a.attempt, internal.enquiries.sendEmail, {
          ...a, attempt: a.attempt + 1,
        });
      }
      throw new Error(`Resend failed (attempt ${a.attempt}): ${res.status} ${body}`);
    }
  },
});
