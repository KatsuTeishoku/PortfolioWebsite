"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseStudyModel } from "@/content/site";

const BoardViewer = dynamic(
  () => import("@/components/work/BoardViewer").then((m) => m.BoardViewer),
  { ssr: false },
);

type View = "render" | "3d";

/**
 * A board preview: a still KiCad render first when one exists, with a toggle
 * to the interactive 3D model. three.js and the model load only when needed.
 */
export function ModelMedia({ model }: { model: CaseStudyModel }) {
  const { render } = model;
  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [view, setView] = useState<View>(render ? "render" : "3d");
  const [opened3d, setOpened3d] = useState(!render);

  useEffect(() => {
    if (render) return;
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [render]);

  const show = (next: View) => {
    setView(next);
    if (next === "3d") setOpened3d(true);
  };

  const mount3d = render ? opened3d : near;

  return (
    <div className="w-full">
      <div
        ref={boxRef}
        className={`board-frame relative ${render ? "aspect-[4/5]" : "aspect-[4/3]"} w-full overflow-hidden rounded-xl border border-hairline bg-linear-to-b from-zinc-300 to-zinc-500 in-[html.dark]:from-zinc-500 in-[html.dark]:to-zinc-800 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]`}
      >
        {render ? (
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
        ) : null}

        {view === "3d" || (render && opened3d) ? (
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              view === "3d" ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={view !== "3d"}
          >
            {mount3d ? (
              <BoardViewer src={model.src} label={model.alt} />
            ) : (
              <p className="absolute inset-0 grid place-items-center text-sm text-zinc-700 in-[html.dark]:text-zinc-200">
                Loading 3D board…
              </p>
            )}
          </div>
        ) : null}

        {render ? (
          <div
            role="group"
            aria-label="Board preview"
            className="absolute top-3 right-3 z-10 flex rounded-full bg-black/35 p-1 text-xs font-medium backdrop-blur-sm"
          >
            {(["render", "3d"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => show(option)}
                aria-pressed={view === option}
                className={`rounded-full px-3 py-1 transition-colors ${
                  view === option
                    ? "bg-white text-zinc-900"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {option === "render" ? "Render" : "3D"}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        {view === "3d" ? "Drag to rotate · scroll to zoom" : "Top view rendered in KiCad · switch to 3D to explore"}
      </p>
    </div>
  );
}
