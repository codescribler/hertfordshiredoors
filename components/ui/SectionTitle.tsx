import type { JSX } from "react";

export function SectionTitle({
  center,
  as: Tag = "h2",
  className = "",
  children,
}: {
  center?: boolean;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={`mt-[18px] font-display font-light leading-[1.02] tracking-[-0.01em] text-[clamp(2.1rem,4.6vw,3.6rem)] [&_em]:text-brass [&_em]:font-normal ${
        center ? "text-center mx-auto" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
