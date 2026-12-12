"use client";

import { ContactEmailLink } from "@/components/ContactChat";
import { NavLinks, Wordmark } from "@/components/NavLinks";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { GitHubLink } from "@/components/GitHubLink";
import { ResumeLink } from "@/components/ResumeLink";
import { site, type SectionId } from "@/content/site";
import { buttonSecondary } from "@/lib/ui";

export function Sidebar({
  activeId,
  onSelect,
}: {
  activeId: SectionId;
  onSelect: (id: SectionId) => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden h-screen w-[16.25rem] flex-col border-r border-hairline bg-rail lg:flex">
      <div className="flex h-full flex-col justify-between px-6 py-10">
        <div className="flex flex-col items-center text-center">
          <ProfilePhoto variant="rail" />
          <div className="mt-5 w-full">
            <Wordmark align="center" onSelect={onSelect} />
            <p className="mt-1.5 text-xs leading-snug text-muted">{site.role}</p>
          </div>
        </div>
        <nav aria-label="Primary">
          <NavLinks activeId={activeId} onSelect={onSelect} />
        </nav>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="grid w-full grid-cols-2 gap-2">
            <ResumeLink className={`${buttonSecondary} px-3 py-2`} label="Résumé" />
            <GitHubLink className={`${buttonSecondary} px-3 py-2`} />
          </div>
          <ContactEmailLink className="text-xs tracking-wide text-muted break-all transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" />
          <p className="text-[0.7rem] tracking-wide text-muted">
            Last updated: {site.lastUpdated}
          </p>
        </div>
      </div>
    </aside>
  );
}
