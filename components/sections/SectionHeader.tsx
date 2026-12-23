import type { ReactNode } from "react";

export function SectionHeader({
  id,
  title,
  description,
  className = "",
}: {
  id?: string;
  title: string;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <header
      id={id}
      className={`mx-auto max-w-5xl scroll-mt-20 lg:scroll-mt-10 2xl:max-w-6xl ${className}`.trim()}
    >
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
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
