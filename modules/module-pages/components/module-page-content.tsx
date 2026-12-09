import { notFound } from "next/navigation";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { moduleLabels, modulePages } from "../data/module-pages";
import ModuleHeader from "./module-header";
import ModuleJourney from "./module-journey";
import ModuleStatusCard from "./module-status-card";
import AssistantEntryCard from "@/modules/ai-assistant/components/assistant-entry-card";

const relatedDescriptions: Record<string, string> = {
  inbox: "Handle active customer conversations.",
  members: "Coordinate ownership across your team.",
  customers: "Keep customer history close to support work.",
  projects: "Track follow-up work and shared outcomes.",
  platform: "Manage workspace health and plan details.",
  settings: "Review workspace preferences and access.",
  tickets: "Track customer requests through resolution.",
  "knowledge-base": "Maintain trusted support answers.",
  "ai-assistant": "Draft replies from approved content.",
  automations: "Route requests and reduce manual steps.",
  reports: "Monitor team activity and service trends.",
  files: "Organize documents used in support work.",
  integrations: "Connect external support services.",
  organizations: "Review customer accounts and workspaces.",
  billing: "Review account charges and payment details.",
  subscriptions: "Manage plan and subscription changes.",
  "audit-logs": "Review account activity history.",
  notifications: "Tune alerts and team delivery preferences.",
};

export default function ModulePageContent({ moduleSlug, organizationSlug }: {
  moduleSlug: string;
  organizationSlug?: string;
}) {
  const definition = modulePages[moduleSlug];
  if (!definition) notFound();

  const relatedItems = definition.related.map((slug) => ({
    title: moduleLabels[slug] ?? slug,
    href: slug === "settings" || slug === "platform" || slug === "organizations" || slug === "billing" || slug === "subscriptions" || slug === "audit-logs" || slug === "notifications"
      ? `/${slug}`
      : `/workspace/${organizationSlug ?? "northstar-studio"}/${slug}`,
    description: relatedDescriptions[slug] ?? "Continue the related workspace flow.",
  }));
  const backHref = definition.area === "workspace" && organizationSlug
    ? `/workspace/${organizationSlug}/inbox`
    : definition.area === "admin" ? "/platform" : "/";

  return <>
    <HeaderNavbar pageLabel={definition.title} sectionLabel={definition.area === "admin" ? "Administration" : "Workspace"} showSearch={false} />
    <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
      <ModuleHeader title={definition.title} eyebrow={definition.eyebrow} description={definition.description} backHref={backHref} backLabel={definition.area === "admin" ? "Back to platform overview" : "Back to inbox"} />
      {moduleSlug === "ai-assistant"
        ? <AssistantEntryCard organizationSlug={organizationSlug} />
        : <ModuleStatusCard title={definition.title} />}
      <ModuleJourney items={relatedItems} />
    </div>
  </>;
}
