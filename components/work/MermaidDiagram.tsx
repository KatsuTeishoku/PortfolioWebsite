import mermaid from "mermaid";
import type { CaseStudyDiagram } from "@/content/site";

export async function MermaidDiagram({
  id,
  diagram,
}: {
  id: string;
  diagram: CaseStudyDiagram;
}) {
  const { svg } = await mermaid.render(`diagram-${id}`, diagram.code, {
    config: { flowchart: { minNodeWidth: 90, rankSpacing: 32 } },
  });
  return (
    <figure className="mermaid-diagram w-full rounded-xl border border-hairline bg-background/40 p-4">
      <figcaption
        id={`caption-${id}`}
        className="mb-3 font-display text-xs font-medium tracking-[0.24em] text-muted uppercase"
      >
        How it works
        <span className="sr-only">. {diagram.alt}</span>
      </figcaption>
      <div
        role="group"
        aria-labelledby={`caption-${id}`}
        tabIndex={0}
        className="overflow-x-auto"
      >
        <div
          aria-hidden
          className="min-w-[880px] [&_svg]:mx-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
    </figure>
  );
}
