"use server";

import { ConvexError } from "convex/values";
import { api } from "@/convex/_generated/api";
import { convexServer } from "@/lib/convexServer";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  message?: string;
  sourcePage: string;
  company?: string;
};

export async function submitEnquiry(input: EnquiryInput): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await convexServer().mutation(api.enquiries.submit, input);
    return { ok: true };
  } catch (e) {
    const msg =
      e instanceof ConvexError && typeof e.data === "string"
        ? e.data
        : "Something went wrong sending your enquiry. Please call us on 07786 556885.";
    return { ok: false, error: msg };
  }
}
