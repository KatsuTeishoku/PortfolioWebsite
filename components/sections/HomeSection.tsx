import { ContactMessageButton } from "@/components/ContactChat";
import { Reveal } from "@/components/Reveal";
import { GitHubLink } from "@/components/GitHubLink";
import { ResumeLink } from "@/components/ResumeLink";
import { home, site } from "@/content/site";
import { buttonGhost, buttonPrimary, buttonSecondary } from "@/lib/ui";

export function HomeSection() {
  return (
    <section
      id="home"
      className="section-enter flex min-h-svh scroll-mt-20 flex-col justify-center px-6 pt-28 pb-20 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-8"
    >
      <div className="mx-auto w-full max-w-5xl 2xl:max-w-6xl">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-card/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur-sm sm:text-sm">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {home.availability}
        </p>

        <h1 className="mt-8 font-display lg:mt-6 font-semibold tracking-tight">
          <span className="block text-[clamp(1.25rem,2.6vw,1.75rem)] text-muted">
            {home.greeting}
          </span>
          <span className="accent-gradient-text mt-3 block max-w-4xl text-[clamp(2.25rem,min(5.4vw,7svh),4.5rem)] lg:mt-2 2xl:max-w-5xl leading-[1.05] pb-1">
            {home.headline}
          </span>
        </h1>

        <p className="mt-6 font-display text-base lg:mt-5 font-medium tracking-wide text-accent sm:text-lg">
          {site.role} · MS Computer Engineering Candidate
        </p>

        <p className="mt-5 max-w-2xl lg:mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {home.positioning}
        </p>

        <div className="mt-9 flex flex-wrap lg:mt-7 items-center gap-3">
          <a href="#work" className={buttonPrimary}>
            View my work
            <span aria-hidden>→</span>
          </a>
          <ResumeLink className={buttonSecondary} />
          <GitHubLink className={buttonSecondary} />
          <ContactMessageButton className={buttonGhost}>Get in touch</ContactMessageButton>
        </div>

        <ul className="mt-14 grid lg:mt-8 grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Impact">
          {home.metrics.map((metric, index) => (
            <li key={metric.label}>
              <Reveal delay={index * 80} className="h-full">
                <div className="content-card h-full rounded-2xl border border-hairline p-5 backdrop-blur-sm lg:p-4">
                  <p className="font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">{metric.label}</p>
                  {metric.detail ? (
                    <p className="mt-1 text-xs leading-relaxed text-muted">{metric.detail}</p>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap gap-2 lg:mt-5" aria-label="Highlights">
          {home.highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-hairline px-3 py-1 text-xs tracking-wide text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
