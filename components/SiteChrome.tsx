"use client";

import type { ReactNode } from "react";
import { ContactChatProvider } from "@/components/ContactChat";
import { MobileNav } from "@/components/MobileNav";
import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useActiveSection } from "@/lib/useActiveSection";

export function SiteChrome({ children }: { children: ReactNode }) {
  const { activeId, navigateTo } = useActiveSection();

  return (
    <ContactChatProvider>
      <Sidebar activeId={activeId} onSelect={navigateTo} />
      <MobileNav activeId={activeId} onSelect={navigateTo} />
      <div className="fixed top-5 right-5 z-50 hidden lg:block">
        <ThemeToggle />
      </div>
      <main id="content" className="lg:ml-[16.25rem]">
        {children}
      </main>
    </ContactChatProvider>
  );
}
