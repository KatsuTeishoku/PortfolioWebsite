import { BoardCard } from "@/components/work/BoardCard";
import { BulletList, MetricList, RoleList, TechList } from "@/components/work/CaseStudy";
import type { LabHardware } from "@/content/site";

/** The Lab in A Box boards in equal columns; subgrid keeps their text lined up. */
export function BoardRow({ hardware }: { hardware: LabHardware }) {
  return (
    <>
      <p className="text-sm font-medium text-accent">{hardware.eyebrow}</p>
      <h4 className="mt-2 font-display text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
        {hardware.title}
      </h4>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted">{hardware.summary}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 sm:gap-x-4 xl:grid-cols-4">
        {hardware.boards.map((board) => (
          <li key={board.id} className="row-span-4 mb-3 grid grid-rows-subgrid gap-0 sm:mb-4 xl:mb-0">
            <BoardCard board={board}>
              <p className="text-[0.95rem] leading-relaxed text-muted">{board.summary}</p>
              <div className="mt-5">
                <MetricList metrics={board.metrics} />
              </div>
              <div className="mt-5 border-t border-hairline pt-4">
                <RoleList roles={hardware.roles} />
              </div>
              <BulletList bullets={board.bullets} />
              <div className="mt-6">
                <TechList tech={board.tech} />
              </div>
            </BoardCard>
          </li>
        ))}
      </ul>
    </>
  );
}
