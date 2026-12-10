import type { ReactNode } from "react";

export function SectionHeader({
  id,
  index,
  title,
  description,
  className = "",
}: {
  id?: string;
  index: string;
  title: string;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <header
      id={id}
      className={`mx-auto max-w-3xl scroll-mt-14 text-center lg:scroll-mt-2 ${className}`.trim()}
    >
      <p className="inline-flex items-center gap-3 font-display text-xs font-medium tracking-[0.28em] text-accent uppercase sm:text-sm">
        <span aria-hidden className="h-px w-8 bg-accent/60" />
        {index}
        <span aria-hidden className="h-px w-8 bg-accent/60" />
      </p>
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function SubsectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={`font-display text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-[1.75rem] ${className}`.trim()}
    >
      {children}
    </h3>
  );
}
