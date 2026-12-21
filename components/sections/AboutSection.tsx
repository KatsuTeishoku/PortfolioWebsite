import { ContactEmailLink, ContactMessageButton } from "@/components/ContactChat";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { GitHubLink } from "@/components/GitHubLink";
import { ResumeLink } from "@/components/ResumeLink";
import { Reveal } from "@/components/Reveal";
import { SkillChip } from "@/components/SkillChip";
import { SectionHeader, SubsectionHeading } from "@/components/sections/SectionHeader";
import { about, site } from "@/content/site";
import { buttonPrimary, buttonSecondary, focusRing } from "@/lib/ui";

const card = "content-card rounded-2xl border border-hairline";

export function AboutSection() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-16">
      <Reveal>
        <SectionHeader
          id="about"
          index="03 · About"
          title="About me"
          description="Education, research, recognition, and the tools I use every day."
        />
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-5xl 2xl:max-w-6xl">
        <div className="grid items-center gap-10 md:grid-cols-[18rem_1fr] md:gap-12">
          <div className="mx-auto w-full max-w-[18rem]">
            <ProfilePhoto variant="about" />
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {site.name}
            </p>
            <p className="mt-2 font-display text-base font-medium text-accent sm:text-lg">
              {site.role}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {about.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              {about.facts.map((fact) => (
                <div key={fact.label} className={`${card} px-4 py-3`}>
                  <dt className="text-xs font-medium tracking-wide text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-20 max-w-5xl 2xl:max-w-6xl">
        <Reveal>
          <SubsectionHeading>Education</SubsectionHeading>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {about.education.map((item, index) => (
            <li key={item.degree}>
              <Reveal delay={index * 90} className="h-full">
                <div className={`${card} h-full p-6 sm:p-7`}>
                  <p className="text-sm font-medium tracking-wide text-muted tabular-nums">
                    {item.dates}
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
                    {item.degree}
                  </p>
                  {"major" in item ? (
                    <p className="mt-1 text-base text-foreground/90">{item.major}</p>
                  ) : null}
                  <p className="mt-2 text-sm text-muted">{item.school}</p>
                  <p className="mt-4 inline-flex rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl 2xl:max-w-6xl gap-14 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <SubsectionHeading>Awards</SubsectionHeading>
          <ul className="mt-6 space-y-3">
            {about.awards.map((award) => (
              <li key={award.name} className={`${card} flex gap-4 p-5`}>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="9" r="6" />
                    <path d="m8.5 14.5-1.5 7 5-3 5 3-1.5-7" />
                  </svg>
                </span>
                <div>
                  <p className="font-medium text-foreground">{award.name}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {award.detail} · {award.dates}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={90}>
          <SubsectionHeading>Scholarships</SubsectionHeading>
          <ul className="mt-6 space-y-3">
            {about.scholarships.map((item) => (
              <li key={item.name} className={`${card} p-5`}>
                <p className="font-medium leading-snug text-foreground">{item.name}</p>
                <p className="mt-1 text-sm text-muted tabular-nums">{item.dates}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-5xl 2xl:max-w-6xl">
        <Reveal>
          <SubsectionHeading>Conferences and events</SubsectionHeading>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {about.presentations.map((item, index) => (
            <li key={`${item.dates}-${item.event}`}>
              <Reveal delay={(index % 2) * 90} className="h-full">
                <div className={`${card} h-full p-6`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-accent">
                      {item.role}
                    </span>
                    <span className="text-sm text-muted tabular-nums">{item.dates}</span>
                  </div>
                  <p className="mt-3 font-medium leading-snug text-foreground">{item.event}</p>
                  {"title" in item ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted italic">
                      &ldquo;{item.title}&rdquo;
                    </p>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-20 max-w-5xl 2xl:max-w-6xl">
        <Reveal>
          <SubsectionHeading>Skills</SubsectionHeading>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {about.skills.map((group, index) => (
            <li key={group.group}>
              <Reveal delay={(index % 2) * 90} className="h-full">
                <div className={`${card} h-full p-6`}>
                  <h4 className="font-display text-base font-semibold tracking-tight text-foreground">
                    {group.group}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <SkillChip name={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mx-auto mt-24 max-w-5xl 2xl:max-w-6xl">
        <div className="contact-panel relative overflow-hidden rounded-3xl border border-hairline bg-gradient-to-br from-accent/20 via-card/70 to-card/40 px-6 py-14 text-center sm:px-12">
          <p className="font-display text-xs font-medium tracking-[0.28em] text-accent uppercase sm:text-sm">
            Contact
          </p>
          <h3 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let&rsquo;s build something that works in the real world.
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&rsquo;m open to roles in embedded systems, automation, and full-stack development.
            Based in {site.location}, happy to work remotely.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ContactMessageButton className={buttonPrimary} />
            <ResumeLink className={buttonSecondary} />
            <GitHubLink className={buttonSecondary} />
          </div>
          <ContactEmailLink
            className={`mt-6 rounded text-sm text-muted underline-offset-4 transition-colors hover:text-accent hover:underline ${focusRing}`}
          />
        </div>
      </Reveal>
    </section>
  );
}
