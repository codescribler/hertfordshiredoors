const BRANDS = ["Endurance", "Homeframe", "Avantal", "REHAU", "Secured by Design"];

export function Marquee() {
  const strip = [...BRANDS, ...BRANDS];
  return (
    <div className="overflow-hidden border-y border-line bg-ink-2 py-5" aria-hidden="true">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 motion-reduce:animate-none">
        {strip.map((b, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg text-cream-dim">
            {b} <span className="text-xs text-brass">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
