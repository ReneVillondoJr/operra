import { Suspense } from "react";
import ModulePageContent from "@/modules/module-pages/components/module-page-content";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";

async function WorkspaceModule({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  return <ModulePageContent moduleSlug={module} />;
}

export default function WorkspaceModulePage({ params }: { params: Promise<{ module: string }> }) {
  return <Suspense fallback={<ModulePageFallback />}><WorkspaceModule params={params} /></Suspense>;
}
