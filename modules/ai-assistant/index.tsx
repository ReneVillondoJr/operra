"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import AssistantEntryCard from "./components/assistant-entry-card";
import AssistantList from "./components/assistant-list";
import { useAssistants } from "./hooks/use-assistants";

export default function AiAssistantModule({ organizationSlug }: { organizationSlug?: string }) {
  const slug = organizationSlug ?? "northstar-studio";
  const { assistants, toggleAssistant } = useAssistants(slug);

  return (
    <>
      <HeaderNavbar pageLabel="AI assistant" sectionLabel="Workspace" showSearch={false} />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">TEAM TOOLS</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">AI assistant</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">Give customers useful answers from approved support content.</p>
        </section>
        <AssistantEntryCard organizationSlug={slug} />
        <AssistantList assistants={assistants} onToggle={toggleAssistant} />
      </div>
    </>
  );
}