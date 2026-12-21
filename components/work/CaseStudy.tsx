import { SkillChip } from "@/components/SkillChip";
import { buttonPrimary } from "@/lib/ui";
import { DetailsDisclosure } from "@/components/work/DetailsDisclosure";
import { ExpandableCard } from "@/components/work/ExpandableCard";
import { MermaidDiagram } from "@/components/work/MermaidDiagram";
import { ModelMedia } from "@/components/work/ModelMedia";
import { SourceLink } from "@/components/work/SourceLink";
import type { CaseStudy as CaseStudyData } from "@/content/site";

export function RoleList({ roles }: { roles: CaseStudyData["roles"] }) {
  return (
    <ul className="project-roles space-y-1.5">
      {roles.map((role) => (
        <li
          key={`${role.title}-${role.dates}`}
          className="flex flex-col gap-0.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <span className="font-medium text-foreground/90">{role.title}</span>
          <span className="shrink-0 tracking-wide text-muted tabular-nums">
            {role.dates}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tech.map((tag) => (
        <li key={tag}>
          <SkillChip name={tag} small />
        </li>
      ))}
    </ul>
  );
}

export function BulletList({ bullets }: { bullets: string[] }) {
  return (
    <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-foreground/90">
      {bullets.map((bullet) => (
        <li key={bullet} className="flex gap-3">
          <span
            aria-hidden
            className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ study }: { study: CaseStudyData }) {
  if (study.image || study.model) return <MediaCaseStudy study={study} />;

  return (
    <ExpandableCard
      summary={
        <>
          {study.eyebrow ? (
            <p className="mb-2 font-display text-xs font-medium tracking-[0.24em] text-accent uppercase">
              {study.eyebrow}
            </p>
          ) : null}
          <h3 className="font-display text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
            {study.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            {study.summary}
          </p>
          <div className="mt-5 border-t border-hairline pt-4">
            <RoleList roles={study.roles} />
          </div>
          <div className="mt-5">
            <TechList tech={study.tech} />
          </div>
          {study.links && study.links.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {study.links.map((link) => (
                <SourceLink key={link.href} link={link} />
              ))}
            </div>
          ) : null}
        </>
      }
      details={
        <>
          <BulletList bullets={study.bullets} />
          {study.recognition ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {study.recognition}
            </p>
          ) : null}
        </>
      }
    />
  );
}

function MediaCaseStudy({ study }: { study: CaseStudyData }) {
  const { image, model } = study;
  return (
    <article className="content-card row-span-2 overflow-hidden rounded-2xl border border-hairline transition duration-300 hover:border-accent/60">
      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex items-center p-4 sm:p-6 lg:pr-0">
          {model ? (
            <ModelMedia model={model} />
          ) : image ? (
            <figure className="w-full overflow-hidden rounded-xl border border-hairline bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </figure>
          ) : null}
        </div>

        <div className="flex flex-col p-6 sm:p-7">
          {study.eyebrow ? (
            <p className="font-display text-xs font-medium tracking-[0.24em] text-accent uppercase">
              {study.eyebrow}
            </p>
          ) : null}
          <h3 className="mt-2 font-display text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
            {study.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            {study.summary}
          </p>

          {study.metrics ? (
            <ul
              className="mt-5 grid grid-cols-2 gap-2.5"
              aria-label="Specifications"
            >
              {study.metrics.map((metric) => (
                <li
                  key={metric.label}
                  className="rounded-xl border border-hairline bg-background/40 px-3.5 py-3"
                >
                  <p className="font-display text-sm font-semibold tracking-tight whitespace-nowrap text-accent sm:text-lg">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">
                    {metric.label}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-5 border-t border-hairline pt-4">
            <RoleList roles={study.roles} />
          </div>

          {study.bulletsInline ? <BulletList bullets={study.bullets} /> : null}

          {study.demos?.length || study.links?.length ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {study.demos?.map((demo) => (
                <a
                  key={demo.href}
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonPrimary} self-start`}
                >
                  {demo.label}
                  <span aria-hidden>↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
              {study.links?.map((link) => (
                <SourceLink key={link.href} link={link} />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {study.diagram ? (
        <div className="px-4 pb-2 sm:px-6">
          <MermaidDiagram id={study.id} diagram={study.diagram} />
        </div>
      ) : null}

      <div className="border-t border-hairline px-6 pb-6 sm:px-7 sm:pb-7">
        <div className="pt-5">
          <TechList tech={study.tech} />
        </div>
        {study.bulletsInline ? null : (
          <DetailsDisclosure label="How I built it">
            <BulletList bullets={study.bullets} />
          </DetailsDisclosure>
        )}
      </div>
    </article>
  );
}
