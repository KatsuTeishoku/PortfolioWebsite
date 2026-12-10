import Image from "next/image";
import { BulletList, RoleList, TechList } from "@/components/work/CaseStudy";
import { DetailsDisclosure } from "@/components/work/DetailsDisclosure";
import type { CaseStudy } from "@/content/site";
import { buttonSecondary, focusRing } from "@/lib/ui";

export function FeaturedProject({ study }: { study: CaseStudy }) {
  return (
    <article className="content-card overflow-hidden rounded-3xl border border-hairline">
      <div className="grid xl:grid-cols-[1.05fr_1fr]">
        {study.image ? (
          <div className="flex items-center p-4 sm:p-6 lg:p-8 xl:pr-0">
            <figure className="w-full overflow-hidden rounded-2xl border border-hairline shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 70vw, 92vw"
                className="h-auto w-full"
              />
            </figure>
          </div>
        ) : null}

        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          {study.eyebrow ? (
            <p className="font-display text-xs font-medium tracking-[0.24em] text-accent uppercase">
              {study.eyebrow}
            </p>
          ) : null}
          <h3 className="mt-3 font-display text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl">
            {study.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">{study.summary}</p>

          {study.metrics ? (
            <ul className="mt-6 grid grid-cols-2 gap-3" aria-label="Results">
              {study.metrics.map((metric) => (
                <li
                  key={metric.label}
                  className="rounded-xl border border-hairline bg-background/40 p-4"
                >
                  <p className="font-display text-base font-semibold tracking-tight whitespace-nowrap text-accent sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                    {metric.label}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6 border-t border-hairline pt-5">
            <RoleList roles={study.roles} />
          </div>
        </div>
      </div>

      <div className="border-t border-hairline p-6 sm:p-8 lg:p-10">
        {study.demos && study.demos.length > 0 ? (
          <>
            <p className="font-display text-sm font-semibold tracking-wide text-foreground">
              Try the live demos
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {study.demos.map((demo) => (
                <a
                  key={demo.href}
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex min-w-0 flex-col gap-3 rounded-2xl ${focusRing}`}
                >
                  {demo.preview ? (
                    <span className="block overflow-hidden rounded-xl border border-hairline">
                      {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF preview */}
                      <img
                        src={demo.preview}
                        alt=""
                        loading="lazy"
                        className="w-full transition duration-500 group-hover:scale-[1.03]"
                      />
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-accent">
                    {demo.label}
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              ))}
            </div>
          </>
        ) : null}

        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <TechList tech={study.tech} />
          {study.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonSecondary} shrink-0 self-start`}
            >
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>

        <DetailsDisclosure label="How I built it">
          <BulletList bullets={study.bullets} />
          {study.recognition ? (
            <p className="mt-5 rounded-xl border border-hairline bg-background/40 px-4 py-3 text-sm leading-relaxed text-muted">
              <span className="font-semibold text-accent">Recognition · </span>
              {study.recognition}
            </p>
          ) : null}
        </DetailsDisclosure>
      </div>
    </article>
  );
}
