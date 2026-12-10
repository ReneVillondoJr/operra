"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import AutomationEntryCard from "./components/automation-entry-card";
import AutomationList from "./components/automation-list";
import { useAutomations } from "./hooks/use-automations";

export default function AutomationsModule({ organizationSlug }: { organizationSlug?: string }) {
  const slug = organizationSlug ?? "northstar-studio";
  const { automations, toggleAutomation } = useAutomations(slug);

  return (
    <>
      <HeaderNavbar pageLabel="Automations" sectionLabel="Workspace" showSearch={false} />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">TEAM TOOLS</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Automations</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">Route conversations and reduce repetitive work with team rules.</p>
        </section>
        <AutomationEntryCard organizationSlug={slug} />
        <AutomationList automations={automations} onToggle={toggleAutomation} />
      </div>
    </>
  );
}