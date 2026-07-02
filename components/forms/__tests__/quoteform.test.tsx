import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/analytics", () => ({ trackQuoteSubmit: vi.fn() }));
const submitEnquiry = vi.fn();
vi.mock("@/app/actions", () => ({ submitEnquiry: (...a: unknown[]) => submitEnquiry(...a) }));

import { QuoteForm } from "../QuoteForm";

function fill() {
  fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "Jane" } });
  fireEvent.change(screen.getByLabelText(/phone/i), { target: { value: "07700900123" } });
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "jane@example.com" } });
}

describe("QuoteForm", () => {
  it("redirects to /thank-you/ on success", async () => {
    submitEnquiry.mockResolvedValue({ ok: true });
    render(<QuoteForm sourcePage="/" />);
    fill();
    fireEvent.submit(screen.getByRole("button", { name: /request my free quote/i }).closest("form")!);
    await waitFor(() => expect(push).toHaveBeenCalledWith("/thank-you/"));
  });

  it("shows the server error and keeps input on failure", async () => {
    submitEnquiry.mockResolvedValue({ ok: false, error: "Please enter a valid phone number." });
    render(<QuoteForm sourcePage="/" />);
    fill();
    fireEvent.submit(screen.getByRole("button", { name: /request my free quote/i }).closest("form")!);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/valid phone number/));
    expect((screen.getByLabelText(/your name/i) as HTMLInputElement).value).toBe("Jane");
  });
});
