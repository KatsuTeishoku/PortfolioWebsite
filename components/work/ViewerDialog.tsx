"use client";

import type { ReactNode, RefObject } from "react";

/**
 * A full-screen viewer over the page: close button at the top left, then a
 * scrolling area. Clicking outside the content closes it, so content must stop
 * click propagation. The native dialog handles Escape, keeps focus inside, and
 * returns focus to the opener on close.
 */
export function ViewerDialog({
  dialogRef,
  label,
  title,
  action,
  onClose,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  label: string;
  title: string;
  action?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={onClose}
      onClick={() => dialogRef.current?.close()}
      className="m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-black/90 text-white opacity-0 transition-opacity duration-200 open:flex open:opacity-100 starting:open:opacity-0"
    >
      <div className="flex shrink-0 items-center gap-4 p-3 sm:p-4">
        <button
          type="button"
          aria-label="Close"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            aria-hidden
            className="size-5"
          >
            <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
        <p className="min-w-0 font-display text-sm font-medium sm:text-base">{title}</p>
        {action}
      </div>
      <div className="flex min-h-0 flex-1 overflow-auto px-3 pb-4 sm:px-6 sm:pb-8">{children}</div>
    </dialog>
  );
}
