import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader, SubsectionHeading } from "@/components/sections/SectionHeader";
import { AutomationCard } from "@/components/work/AutomationCard";
import { CaseStudy } from "@/components/work/CaseStudy";
import { ExperienceList } from "@/components/work/ExperienceList";
import { FeaturedProject } from "@/components/work/FeaturedProject";
import { caseStudies, featuredStudy, type CaseStudy as CaseStudyData } from "@/content/site";

const automations = caseStudies.filter((study) => study.id.startsWith("n8n-"));
const products = caseStudies.filter(
  (study) => !automations.includes(study) && (study.image || study.model),
);
const others = caseStudies.filter(
  (study) => !automations.includes(study) && !products.includes(study),
);

const column = "mx-auto max-w-5xl 2xl:max-w-6xl";

function GroupHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <SubsectionHeading>{title}</SubsectionHeading>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{children}</p>
    </Reveal>
  );
}

/**
 * Each card spans three subgrid rows (summary, body, details) so paired bodies
 * line up and opening one card grows only its own details row. Between lg and xl
 * the sidebar leaves too little room for two columns.
 */
function CardGrid({
  studies,
  Card,
}: {
  studies: CaseStudyData[];
  Card: (props: { study: CaseStudyData }) => ReactNode;
}) {
  return (
    <ul className="mt-8 grid gap-x-5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {studies.map((study, index) => (
        <li key={study.id} className="row-span-3 mb-5 grid grid-rows-subgrid">
          <Reveal delay={(index % 2) * 90} className="row-span-3 grid grid-rows-subgrid">
            <Card study={study} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function WorkSection() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-16">
      <Reveal>
        <SectionHeader
          id="work"
          title="Selected work"
          description="Research instruments, automation, and products I've built, with the numbers behind them."
        />
      </Reveal>

      <div className={`${column} mt-10`}>
        <Reveal>
          <FeaturedProject study={featuredStudy} />
        </Reveal>
      </div>

      <div className={`${column} mt-20`}>
        <GroupHeader title="n8n automation series">
          Eight independent projects from December 2026, starting with the self-hosted server the
          rest run on.
        </GroupHeader>
        <CardGrid studies={automations} Card={AutomationCard} />
      </div>

      <div className={`${column} mt-16`}>
        <GroupHeader title="Products and hardware">
          A point-of-sale system, a 3D-printed training eye, and the circuit boards inside Lab in A
          Box.
        </GroupHeader>
        <ul className="mt-8 space-y-5">
          {products.map((study) => (
            <li key={study.id}>
              <Reveal>
                <CaseStudy study={study} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className={`${column} mt-20`}>
        <GroupHeader title="More projects">
          Industry research, client software, and my 3D printing business.
        </GroupHeader>
        <CardGrid studies={others} Card={CaseStudy} />
      </div>

      <div className={`${column} mt-20`}>
        <Reveal>
          <SubsectionHeading>Experience</SubsectionHeading>
        </Reveal>
        <div className="mt-10">
          <ExperienceList />
        </div>
      </div>
    </section>
  );
}
