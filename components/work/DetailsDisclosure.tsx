"use client";

import { useId, useState, type ReactNode } from "react";
import { focusRing } from "@/lib/ui";

export function DetailsDisclosure({
  children,
  label = "Details",
  openLabel = "Show less",
}: {
  children: ReactNode;
  label?: string;
  openLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className={`group inline-flex cursor-pointer items-center gap-2 rounded-full font-display text-sm font-medium tracking-wide text-accent transition-colors hover:text-foreground ${focusRing}`}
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
      <div
        id={panelId}
        role="region"
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`transition-opacity duration-300 ease-out ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
