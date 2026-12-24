"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ModelMedia } from "@/components/work/ModelMedia";
import { ViewerDialog } from "@/components/work/ViewerDialog";
import type { LabBoard } from "@/content/site";

/**
 * One column of the Lab in A Box board row. The whole card opens a viewer with
 * the 3D model beside the board's details (`children`).
 */
export function BoardCard({
  board,
  children,
}: {
  board: Pick<LabBoard, "title" | "tagline" | "model" | "metrics">;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { title, tagline, model } = board;
  const [keyMetric] = board.metrics;

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className="group/board relative row-span-4 grid grid-rows-subgrid gap-0 rounded-2xl border border-hairline bg-background/40 p-3 transition-colors hover:border-accent/60 sm:p-4">
        <div className="board-frame relative aspect-[4/5] overflow-hidden rounded-xl border border-hairline bg-linear-to-b from-zinc-300 to-zinc-500 in-[html.dark]:from-zinc-500 in-[html.dark]:to-zinc-800">
          <div className="absolute inset-3 sm:inset-4">
            <Image
              src={model.render.src}
              alt={model.render.alt}
              fill
              sizes="(min-width: 1280px) 14rem, (min-width: 640px) 40vw, 45vw"
              className="object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover/board:scale-[1.03]"
            />
          </div>
        </div>
        <div className="mt-4">
          <h5 className="font-display text-base leading-snug font-semibold tracking-tight text-foreground">
            {title}
          </h5>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{tagline}</p>
        </div>
        <div className="mt-4">
          <p className="font-display text-base font-semibold tracking-tight text-accent">
            {keyMetric.value}
          </p>
          <p className="mt-0.5 text-xs leading-snug text-muted">{keyMetric.label}</p>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`View the ${title} board`}
          onClick={show}
          className="mt-4 cursor-pointer self-end border-t border-hairline pt-3 text-left font-display text-sm font-semibold tracking-wide text-accent after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
        >
          View board
        </button>
      </div>

      <ViewerDialog
        dialogRef={dialogRef}
        label={`${title} board`}
        title={`Lab in A Box · ${title}`}
        onClose={() => setOpen(false)}
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="m-auto grid w-full max-w-5xl gap-6 rounded-2xl bg-card p-4 text-foreground sm:p-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8 lg:p-8"
        >
          <div className="lg:sticky lg:top-0 lg:self-start">
            {open ? <ModelMedia model={model} /> : null}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </ViewerDialog>
    </>
  );
}
