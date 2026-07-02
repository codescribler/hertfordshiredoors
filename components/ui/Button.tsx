import Link from "next/link";

type Props = {
  href?: string;
  variant?: "brass" | "ghost";
  size?: "md" | "lg";
  block?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
  onClick?: () => void;
  target?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "brass", size = "md", block, type, disabled, onClick, target, children }: Props) {
  const base =
    "inline-flex items-center justify-center gap-[0.6em] font-sans font-medium whitespace-nowrap rounded-full border border-transparent cursor-pointer transition-all duration-[400ms] ease-(--ease-soft)";
  const sizes = size === "lg" ? "px-8 py-[17px] text-base" : "px-[26px] py-3.5 text-[15px]";
  const variants =
    variant === "brass"
      ? "bg-brass text-[#1a160c] shadow-[0_10px_30px_-12px_rgba(198,161,91,.6)] hover:bg-brass-soft hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-12px_rgba(198,161,91,.7)]"
      : "bg-transparent text-cream border-[rgba(236,232,223,.34)] hover:bg-cream hover:text-ink hover:border-cream";
  const cls = `${base} ${sizes} ${variants} ${block ? "w-full" : ""} ${disabled ? "opacity-60 pointer-events-none" : ""}`;
  if (href) {
    return (
      <Link href={href} className={cls} target={target} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={cls} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
