import { describe, it, expect } from "vitest";
import { ROUTES } from "../routes";

const EXPECTED = [
  "/", "/about/", "/contact-us/", "/locations/", "/gallery/", "/brochures/",
  "/privacy-policy/", "/thank-you/", "/door-designer/",
  "/composite-front-doors-aylesbury/", "/composite-front-doors-bovingdon/",
  "/composite-front-doors-hempstead/", "/composite-front-doors-st-albans/",
  "/composite-front-doors-tring/", "/front-doors-replacement-berkhamsted/",
  "/front-doors-watford/",
];

describe("ROUTES manifest", () => {
  it("contains exactly the 16 launch routes", () => {
    expect(ROUTES.map((r) => r.path).sort()).toEqual([...EXPECTED].sort());
  });
  it("every path has a trailing slash and unique title", () => {
    for (const r of ROUTES) expect(r.path.endsWith("/")).toBe(true);
    expect(new Set(ROUTES.map((r) => r.title)).size).toBe(ROUTES.length);
  });
});
