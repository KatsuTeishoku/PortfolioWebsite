"use client";

import { useId, useState, type ReactNode } from "react";
import { focusRing } from "@/lib/ui";

/**
 * A project card on three rows of a parent CSS subgrid: summary, body, details.
 * Cards side by side share the first two rows, so their bodies start level
 * whatever the summary length, while only an opened card fills row 3. The card
 * next to it keeps its size instead of stretching.
 */
export function ExpandableCard({
  summary,
  body,
  details,
  label = "Details",
  openLabel = "Show less",
}: {
  summary: ReactNode;
  body: ReactNode;
  details: ReactNode;
  label?: string;
  openLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="split-card group row-span-3 grid grid-rows-subgrid">
      <div
        className={`content-card row-span-2 grid grid-rows-subgrid border border-hairline p-6 transition-colors duration-300 group-hover:border-accent/60 sm:p-7 ${
          open ? "rounded-t-2xl border-b-0" : "rounded-2xl"
        }`}
      >
        <div>{summary}</div>
        <div className="flex flex-col pt-5">
          {body}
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
