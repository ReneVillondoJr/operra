import { Suspense } from "react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";
import CreateAssistantWizard from "@/modules/ai-assistant/components/create-assistant-wizard";

async function CreateAssistantPageContent({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  const { organizationSlug } = await params;

  return <>
    <HeaderNavbar pageLabel="Create AI assistant" sectionLabel="Workspace" showSearch={false} />
    <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
      <CreateAssistantWizard organizationSlug={organizationSlug} />
    </div>
  </>;
}

export default function CreateAssistantPage({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  return (
    <Suspense fallback={<ModulePageFallback />}>
      <CreateAssistantPageContent params={params} />
    </Suspense>
  );
}
