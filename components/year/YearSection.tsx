import type { ReactNode } from "react";

type YearSectionProps = {
  title?: string;
  id?: string;
  className?: string;
  children: ReactNode;
};

// The one section wrapper every year-page block uses, so heading style and
// spacing stay identical across all thirteen editions.
export function YearSection({
  title,
  id,
  className,
  children,
}: YearSectionProps) {
  return (
    <section
      id={id}
      className={className ? `year-section ${className}` : "year-section"}
    >
      {title ? <h2 className="year-section-title">{title}</h2> : null}
      {children}
    </section>
  );
}
