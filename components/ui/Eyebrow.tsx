export function Eyebrow({ light, center, children }: { light?: boolean; center?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.6em] font-sans text-xs font-medium uppercase tracking-[0.22em] ${
        light ? "text-brass-soft" : "text-brass"
      } ${center ? "w-full justify-center text-center" : ""}`}
    >
      {children}
    </span>
  );
}
