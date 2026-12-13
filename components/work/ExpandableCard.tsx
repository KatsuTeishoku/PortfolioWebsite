"use client";

import { useId, useState, type ReactNode } from "react";
import { focusRing } from "@/lib/ui";

/**
 * A project card split into two stacked boxes that sit on a parent CSS subgrid:
 * the summary box (row 1) and the details box (row 2). Cards side by side share
 * row 1, so their summaries stay equal height, while only an opened card fills
 * row 2. The card next to it keeps its size instead of stretching.
 */
export function ExpandableCard({
  summary,
  details,
  label = "Details",
  openLabel = "Show less",
}: {
  summary: ReactNode;
  details: ReactNode;
  label?: string;
  openLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="split-card group row-span-2 grid grid-rows-subgrid transition duration-300 hover:-translate-y-1">
      <div
        className={`content-card flex flex-col border border-hairline p-6 transition-colors duration-300 group-hover:border-accent/60 sm:p-7 ${
          open ? "rounded-t-2xl border-b-0" : "rounded-2xl"
        }`}
      >
        {summary}
        <div className="mt-auto pt-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((current) => !current)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full font-display text-sm font-medium tracking-wide text-accent transition-colors hover:text-foreground ${focusRing}`}
          >
            {open ? openLabel : label}
            <svg
              viewBox="0 0 16 16"
              className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m4 6 4 4 4-4" />
            </svg>
          </button>
        </div>
      </div>
      <div
        id={panelId}
        role="region"
        aria-hidden={!open}
        inert={!open}
        className={`grid self-start transition-[grid-template-rows] duration-300 ease-out ${
          open
            ? "content-card grid-rows-[1fr] rounded-b-2xl border border-t-0 border-hairline group-hover:border-accent/60"
            : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`px-6 pb-6 transition-opacity duration-300 ease-out sm:px-7 sm:pb-7 [&>ul:first-child]:mt-0 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {details}
          </div>
        </div>
      </div>
    </article>
  );
}
