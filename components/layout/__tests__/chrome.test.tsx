import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "../Footer";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("Footer", () => {
  it("shows the exact NAP", () => {
    render(<Footer />);
    expect(screen.getByText("07786 556885")).toBeTruthy();
    expect(screen.getByText("hello@hertfordshiredoors.co.uk")).toBeTruthy();
    expect(screen.getByText(/22b Hyde Lane/)).toBeTruthy();
    expect(screen.getByText(/HP3 0EG/)).toBeTruthy();
  });
  it("designer CTA points at /door-designer/", () => {
    render(<Footer />);
    const cta = screen.getAllByRole("link", { name: "Design your door" })[0];
    expect(cta.getAttribute("href")).toBe("/door-designer");
  });
});
