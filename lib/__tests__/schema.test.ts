import { describe, it, expect } from "vitest";
import { localBusinessJsonLd, breadcrumbJsonLd } from "../schema";
import { SITE } from "../site";

describe("localBusinessJsonLd", () => {
  it("carries the exact NAP", () => {
    const ld = localBusinessJsonLd();
    expect(ld.telephone).toBe("+447786556885");
    expect(ld.email).toBe("hello@hertfordshiredoors.co.uk");
    expect(ld.address.streetAddress).toBe("22b Hyde Lane");
    expect(ld.address.postalCode).toBe("HP3 0EG");
    expect(ld.aggregateRating.ratingValue).toBe("4.9");
  });
});

describe("breadcrumbJsonLd", () => {
  it("builds absolute positioned items", () => {
    const ld = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about/" },
    ]);
    expect(ld.itemListElement[1]).toMatchObject({
      position: 2,
      item: `${SITE.url}/about/`,
    });
  });
});
