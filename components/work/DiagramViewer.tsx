"use client";

import { useRef, useState, type ReactNode } from "react";
import { focusRing } from "@/lib/ui";

const icon = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/**
 * A block diagram shown as a clickable preview. Clicking it opens the whole
 * diagram over the page, photo-viewer style. The native dialog handles Escape,
 * keeps focus inside, and returns focus to the preview on close.
 */
export function DiagramViewer({
  title,
  alt,
  aspectRatio,
  children,
}: {
  title: string;
  alt: string;
  aspectRatio: number;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const show = () => {
    setOpen(true);
    setZoomed(false);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <figure>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View the ${title} block diagram full size`}
        onClick={show}
        className={`mermaid-diagram group/diagram block w-full cursor-zoom-in rounded-xl border border-hairline bg-background/40 p-3 text-left transition-colors hover:border-accent/60 ${focusRing}`}
      >
        <span className="flex items-center justify-between gap-3 text-xs text-muted">
          Block diagram
          <span className="inline-flex items-center gap-1.5 transition-colors group-hover/diagram:text-accent">
            View full size
            <svg {...icon} className="size-3.5">
              <path d="M9.5 2.5h4v4M13.5 2.5l-4.5 4.5M6.5 13.5h-4v-4M2.5 13.5 7 9" />
            </svg>
          </span>
        </span>
        <span className="mt-3 block h-36">{children}</span>
      </button>
      <figcaption className="sr-only">{alt}</figcaption>

      <dialog
        ref={dialogRef}
        aria-label={`${title} block diagram`}
        onClose={() => setOpen(false)}
        onClick={close}
        className="m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-black/90 text-white opacity-0 transition-opacity duration-200 open:flex open:opacity-100 starting:open:opacity-0"
      >
        <div className="flex shrink-0 items-center gap-4 p-3 sm:p-4">
          <button
            type="button"
            aria-label="Close diagram"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg {...icon} className="size-5">
              <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
            </svg>
          </button>
          <p className="min-w-0 font-display text-sm font-medium sm:text-base">{title}</p>
          {/* A wide diagram is too small to read on a phone when it fits the screen. */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setZoomed((current) => !current);
            }}
            className="ml-auto shrink-0 rounded-full bg-white/15 px-4 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
          >
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
        </div>
        <div className="flex min-h-0 flex-1 overflow-auto px-3 pb-4 sm:px-6 sm:pb-8">
          {open ? (
            <div
              onClick={(event) => event.stopPropagation()}
              className="mermaid-diagram m-auto shrink-0 rounded-xl bg-card p-3 sm:p-6"
              style={{
                aspectRatio,
                width: zoomed ? "60rem" : `min(100%, 80rem, ${78 * aspectRatio}dvh)`,
              }}
            >
              {children}
            </div>
          ) : null}
        </div>
      </dialog>
    </figure>
  );
}
