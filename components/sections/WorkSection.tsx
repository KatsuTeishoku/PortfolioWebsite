import { Reveal } from "@/components/Reveal";
import { SectionHeader, SubsectionHeading } from "@/components/sections/SectionHeader";
import { CaseStudy } from "@/components/work/CaseStudy";
import { ExperienceList } from "@/components/work/ExperienceList";
import { FeaturedProject } from "@/components/work/FeaturedProject";
import { caseStudies, featuredStudy } from "@/content/site";

export function WorkSection() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-16">
      <Reveal>
        <SectionHeader
          id="work"
          index="02 · Work"
          title="Selected work"
          description="Research instruments, automation, and products I've built, with the numbers behind them."
        />
      </Reveal>

      <div className="mx-auto mt-14 max-w-5xl 2xl:max-w-6xl">
        <Reveal>
          <FeaturedProject study={featuredStudy} />
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-5xl 2xl:max-w-6xl">
        <Reveal>
          <SubsectionHeading className="text-center">More projects</SubsectionHeading>
        </Reveal>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <li key={study.id} className={study.image ? "md:col-span-2" : undefined}>
              <Reveal delay={study.image ? 0 : (index % 2) * 90} className="h-full">
                <CaseStudy study={study} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-24 max-w-3xl">
        <Reveal>
          <SubsectionHeading className="text-center">Experience</SubsectionHeading>
        </Reveal>
        <div className="mt-10">
          <ExperienceList />
        </div>
      </div>
    </section>
  );
}
