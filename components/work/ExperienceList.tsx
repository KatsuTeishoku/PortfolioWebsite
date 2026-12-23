import { Reveal } from "@/components/Reveal";
import { experience } from "@/content/site";

export function ExperienceList() {
  return (
    <ol className="experience-timeline relative ml-1 border-l-2 border-hairline">
      {experience.map((item) => {
        const current = item.dates.endsWith("present");
        return (
          <li key={`${item.dates}-${item.title}`} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute top-1.5 left-[-7px] size-3 rounded-full border-2 border-background ${
                current ? "bg-accent ring-4 ring-accent/20" : "bg-muted"
              }`}
            />
            <Reveal className="lg:grid lg:grid-cols-[11rem_1fr] lg:gap-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 self-start lg:flex-col lg:items-start lg:gap-y-2 lg:pt-0.5">
                <p className="text-sm font-medium tracking-wide text-muted tabular-nums">
                  {item.dates}
                </p>
                {current ? (
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                    Current
                  </span>
                ) : null}
              </div>
              <div className="mt-1.5 max-w-3xl lg:mt-0">
              <p className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {item.title}
              </p>
              {item.org ? <p className="mt-0.5 text-base text-accent">{item.org}</p> : null}
              {Array.isArray(item.detail) ? (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-relaxed text-muted marker:text-accent">
                  {item.detail.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : item.detail ? (
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.detail}</p>
              ) : null}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
