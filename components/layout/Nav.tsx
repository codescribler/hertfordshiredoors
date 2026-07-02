"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const LINKS = [
  { href: "/gallery/", label: "Gallery" },
  { href: "/brochures/", label: "Brochures" },
  { href: "/about/", label: "About" },
  { href: "/locations/", label: "Locations" },
  { href: "/contact-us/", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[clamp(20px,5vw,56px)] transition-all duration-[400ms] ease-(--ease-soft) ${
        scrolled ? "py-3.5 bg-[rgba(10,11,14,.82)] backdrop-blur-xl border-b border-line" : "py-[22px] bg-gradient-to-b from-[rgba(8,9,11,.6)] to-transparent"
      }`}
    >
      <Link href="/" className="flex items-center gap-3">
        <span className="grid size-[38px] place-items-center rounded-[9px] bg-brass font-display text-[17px] font-semibold text-[#1a160c]">
          HD
        </span>
        <span className="font-display text-[19px] leading-none">
          Hertfordshire
          <em className="mt-[3px] block font-sans text-xs not-italic uppercase tracking-[0.34em] text-brass">Doors</em>
        </span>
      </Link>

      <nav
        className={`max-lg:fixed max-lg:inset-0 max-lg:z-[-1] max-lg:flex-col max-lg:items-center max-lg:justify-center max-lg:gap-8 max-lg:bg-ink/95 max-lg:backdrop-blur-xl max-lg:text-2xl ${
          open ? "max-lg:flex" : "max-lg:hidden"
        } lg:flex lg:gap-[34px]`}
      >
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-[14.5px] tracking-[0.02em] text-cream-dim transition-colors hover:text-cream max-lg:text-2xl">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <a href={SITE.phoneHref} className="text-[14.5px] text-cream-dim transition-colors hover:text-cream max-sm:hidden">
          {SITE.phoneDisplay}
        </a>
        <span className="max-md:hidden">
          <Button href={SITE.designerPath}>Design your door</Button>
        </span>
        <button
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-px w-6 bg-cream transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-cream transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>
    </header>
  );
}
