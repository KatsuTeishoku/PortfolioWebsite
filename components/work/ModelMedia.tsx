"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import type { BoardModel } from "@/content/site";

const BoardViewer = dynamic(
  () => import("@/components/work/BoardViewer").then((m) => m.BoardViewer),
  { ssr: false },
);

/**
 * A board's interactive 3D model, with a toggle to its still KiCad render.
 * Mount it only when needed: it loads three.js and the model.
 */
export function ModelMedia({ model }: { model: BoardModel }) {
  const { render } = model;
  const [view, setView] = useState<"3d" | "render">("3d");

  return (
    <div className="w-full">
      <div className="board-frame relative aspect-square w-full overflow-hidden rounded-xl border border-hairline bg-linear-to-b from-zinc-300 to-zinc-500 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] in-[html.dark]:from-zinc-500 in-[html.dark]:to-zinc-800 lg:aspect-[4/5]">
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            view === "3d" ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={view !== "3d"}
        >
          <BoardViewer src={model.src} label={model.alt} />
        </div>

        <div
          className={`absolute inset-0 p-5 transition-opacity duration-300 sm:p-7 ${
            view === "render" ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={view !== "render"}
        >
          <div className="relative h-full w-full">
            <Image
              src={render.src}
              alt={render.alt}
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Board preview"
          className="absolute top-3 right-3 z-10 flex rounded-full bg-black/35 p-1 text-xs font-medium backdrop-blur-sm"
        >
          {(["3d", "render"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setView(option)}
              aria-pressed={view === option}
              className={`rounded-full px-3 py-1 transition-colors ${
                view === option ? "bg-white text-zinc-900" : "text-white/85 hover:text-white"
              }`}
            >
              {option === "3d" ? "3D" : "Render"}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        {view === "3d" ? "Drag to rotate · scroll to zoom" : "Top view rendered in KiCad"}
      </p>
    </div>
  );
}
