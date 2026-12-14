"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CaseStudyModel } from "@/content/site";

const BoardViewer = dynamic(
  () => import("@/components/work/BoardViewer").then((m) => m.BoardViewer),
  { ssr: false },
);

/**
 * An interactive 3D model in place of a project image. three.js and the model
 * load only once the card is about to scroll into view.
 */
export function ModelMedia({ model }: { model: CaseStudyModel }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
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
  }, []);

  return (
    <div className="w-full">
      <div
        ref={boxRef}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-linear-to-b from-zinc-300 to-zinc-500 in-[html.dark]:from-zinc-500 in-[html.dark]:to-zinc-800 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]"
      >
        {near ? (
          <BoardViewer src={model.src} label={model.alt} />
        ) : (
          <p className="absolute inset-0 grid place-items-center text-sm text-zinc-700 in-[html.dark]:text-zinc-200">
            Loading 3D board…
          </p>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-muted">Drag to rotate · scroll to zoom</p>
    </div>
  );
}
