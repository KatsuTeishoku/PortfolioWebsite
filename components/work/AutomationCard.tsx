import { BulletList, MetricList, TechList } from "@/components/work/CaseStudy";
import { ExpandableCard } from "@/components/work/ExpandableCard";
import { MermaidDiagram } from "@/components/work/MermaidDiagram";
import { SourceLink } from "@/components/work/SourceLink";
import type { CaseStudy } from "@/content/site";

/** A card for the two-column n8n grid: demo GIF on top, block diagram preview below. */
export function AutomationCard({ study }: { study: CaseStudy }) {
  const { image, diagram } = study;
  return (
    <ExpandableCard
      label="How I built it"
      summary={
        <>
          {image ? (
            <div className="-mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl border-b border-hairline sm:-mx-7 sm:-mt-7">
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
            </div>
          ) : null}
          <p className="text-sm font-medium text-accent">{study.eyebrow}</p>
          <h4 className="mt-1.5 font-display text-xl leading-snug font-semibold tracking-tight text-foreground">
            {study.title}
          </h4>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{study.summary}</p>
        </>
      }
      body={
        <div className="space-y-5">
          {diagram ? (
            <MermaidDiagram id={study.id} title={study.title} diagram={diagram} />
          ) : null}
          {study.metrics ? <MetricList metrics={study.metrics} /> : null}
          <TechList tech={study.tech} />
          {study.links?.map((link) => (
            <SourceLink key={link.href} link={link} />
          ))}
        </div>
      }
      details={<BulletList bullets={study.bullets} />}
    />
  );
}
