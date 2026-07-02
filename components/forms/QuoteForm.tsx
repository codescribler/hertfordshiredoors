"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitEnquiry } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { trackQuoteSubmit } from "@/lib/analytics";

const field =
  "w-full rounded-lg border border-line bg-ink-3 px-4 py-3 text-[15px] text-cream placeholder:text-cream-dim focus:border-brass focus:outline-none";

export function QuoteForm({ sourcePage }: { sourcePage: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await submitEnquiry({
        name: String(fd.get("name") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        email: String(fd.get("email") ?? ""),
        message: String(fd.get("message") ?? "") || undefined,
        company: String(fd.get("company") ?? "") || undefined,
        sourcePage,
      });
      if (res.ok) {
        trackQuoteSubmit();
        router.push("/thank-you/");
      } else {
        setError(res.error);
        setPending(false);
      }
    } catch {
      setError("Something went wrong sending your enquiry. Please call us on 07786 556885.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      <div>
        <label htmlFor="q-name" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Your name</label>
        <input id="q-name" name="name" type="text" required maxLength={200} className={field} />
      </div>
      <div>
        <label htmlFor="q-phone" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Phone</label>
        <input id="q-phone" name="phone" type="tel" required className={field} />
      </div>
      <div>
        <label htmlFor="q-email" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">Email</label>
        <input id="q-email" name="email" type="email" required className={field} />
      </div>
      <div>
        <label htmlFor="q-msg" className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-cream-dim">About your project</label>
        <textarea id="q-msg" name="message" rows={3} className={field} />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && (
        <p role="alert" className="rounded-lg border border-brass/40 bg-brass/10 px-4 py-3 text-sm text-brass-soft">
          {error}
        </p>
      )}
      <Button type="submit" block disabled={pending}>
        {pending ? "Sending…" : "Request my free quote"}
      </Button>
      <p className="text-center text-xs text-cream-dim">Free &amp; no obligation. We never share your details.</p>
    </form>
  );
}
