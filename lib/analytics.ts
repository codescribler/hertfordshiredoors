"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";

export function trackDesignerClick(location: string) {
  try {
    sendGAEvent("event", "door_designer_click", { location });
    track("door_designer_click", { location });
  } catch {
    /* analytics must never break the UI */
  }
}

export function trackQuoteSubmit() {
  try {
    sendGAEvent("event", "quote_submit", {});
    track("quote_submit");
  } catch {}
}
