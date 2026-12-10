import { Suspense } from "react";
import AutomationsModule from "@/modules/automations";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";

async function AutomationsPageContent({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  const { organizationSlug } = await params;
  return <AutomationsModule organizationSlug={organizationSlug} />;
}

export default function AutomationsPage({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  return (
    <Suspense fallback={<ModulePageFallback />}>
      <AutomationsPageContent params={params} />
    </Suspense>
  );
}
