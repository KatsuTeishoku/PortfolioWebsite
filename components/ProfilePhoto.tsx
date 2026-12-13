"use client";

import Image from "next/image";
import { site } from "@/content/site";

const variants = {
  rail: {
    box: "h-28 w-28 rounded-full",
    sizes: "112px",
    object: "object-cover",
    headshot: true,
    preload: true,
  },
  header: {
    box: "h-9 w-9 rounded-full",
    sizes: "36px",
    object: "object-cover",
    headshot: true,
    preload: false,
  },
  about: {
    box: "aspect-[4/5] w-full max-w-[18rem] rounded-3xl",
    sizes: "(max-width: 640px) 80vw, 288px",
    object: "object-cover",
    headshot: false,
    preload: false,
  },
} as const;

export function ProfilePhoto({
  variant,
}: {
  variant: keyof typeof variants;
}) {
  const config = variants[variant];

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-hairline ${config.box}`}
    >
      <Image
        src={config.headshot ? site.portrait.headshot : site.portrait.src}
        alt={site.portrait.alt}
        fill
        sizes={config.sizes}
        preload={config.preload}
        className={config.object}
      />
    </div>
  );
}
