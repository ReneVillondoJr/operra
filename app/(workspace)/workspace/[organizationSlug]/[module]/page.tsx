import { Suspense } from "react";
import ModulePageContent from "@/modules/module-pages/components/module-page-content";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";

async function WorkspaceModule({ params }: {
  params: Promise<{ organizationSlug: string; module: string }>;
}) {
  const { organizationSlug, module } = await params;
  return <ModulePageContent moduleSlug={module} organizationSlug={organizationSlug} />;
}

export default function WorkspaceModulePage({ params }: {
  params: Promise<{ organizationSlug: string; module: string }>;
}) {
  return <Suspense fallback={<ModulePageFallback />}><WorkspaceModule params={params} /></Suspense>;
}
