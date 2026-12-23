import mermaid from "mermaid";
import { DiagramViewer } from "@/components/work/DiagramViewer";
import type { CaseStudyDiagram } from "@/content/site";

export async function MermaidDiagram({
  id,
  title,
  diagram,
}: {
  id: string;
  title: string;
  diagram: CaseStudyDiagram;
}) {
  const { svg } = await mermaid.render(`diagram-${id}`, diagram.code, {
    config: { flowchart: { minNodeWidth: 90, rankSpacing: 32 } },
  });
  const [, width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) ?? [];

  return (
    <DiagramViewer
      title={title}
      alt={diagram.alt}
      aspectRatio={Number(width) / Number(height)}
    >
      <span
        aria-hidden
        className="block size-full [&_svg]:size-full [&_svg]:max-w-none!"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </DiagramViewer>
  );
}
