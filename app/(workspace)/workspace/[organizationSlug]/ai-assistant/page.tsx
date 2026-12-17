import { Suspense } from "react";
import AiAssistantModule from "@/modules/ai-assistant";
import ModulePageFallback from "@/modules/module-pages/components/module-page-fallback";

async function AiAssistantPageContent({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  const { organizationSlug } = await params;
  return <AiAssistantModule organizationSlug={organizationSlug} />;
}

export default function AiAssistantPage({ params }: {
  params: Promise<{ organizationSlug: string }>;
}) {
  return (
    <Suspense fallback={<ModulePageFallback />}>
      <AiAssistantPageContent params={params} />
    </Suspense>
  );
}
