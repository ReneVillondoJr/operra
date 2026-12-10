import { Suspense } from "react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";
import CreateAutomationWizard from "@/modules/automations/components/create-automation-wizard";

async function CreateAutomationPageContent({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  const { organizationSlug } = await params;

  return (
    <>
      <HeaderNavbar pageLabel="Create automation" sectionLabel="Workspace" showSearch={false} />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <CreateAutomationWizard organizationSlug={organizationSlug} />
      </div>
    </>
  );
}

export default function CreateAutomationPage({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  return (
    <Suspense fallback={<ModulePageFallback />}>
      <CreateAutomationPageContent params={params} />
    </Suspense>
  );
}
