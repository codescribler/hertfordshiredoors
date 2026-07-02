import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../Button";
import { Eyebrow } from "../Eyebrow";

describe("Button", () => {
  it("renders a link when href is given", () => {
    render(<Button href="/door-designer/">Design your door</Button>);
    const a = screen.getByRole("link", { name: "Design your door" });
    expect(a.getAttribute("href")).toBe("/door-designer");
  });
  it("renders a button element otherwise", () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  });
});

describe("Eyebrow", () => {
  it("renders children", () => {
    render(<Eyebrow>Kind words</Eyebrow>);
    expect(screen.getByText("Kind words")).toBeTruthy();
  });
});
