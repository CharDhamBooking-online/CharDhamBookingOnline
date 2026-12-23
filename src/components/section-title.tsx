import type { ReactNode } from "react";

export function SectionTitle({
  eyebrow,
  title,
  children,
  light = false,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`section-title${light ? " section-title-light" : ""}${centered ? " text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
