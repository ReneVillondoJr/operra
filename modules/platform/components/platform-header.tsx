import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PlatformHeader({ onCreateWorkspace }: { onCreateWorkspace: () => void }) {
  return <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <p className="mb-2 text-[9px] font-semibold tracking-[.1em] text-muted-foreground">OPERATIONS / PLATFORM</p>
      <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Platform overview</h1>
      <p className="mt-1.5 text-xs text-muted-foreground">Manage workspaces, plans, and platform health in one place.</p>
    </div>
    <Button onClick={onCreateWorkspace} className="shrink-0 bg-primary text-xs"><Plus />Create workspace</Button>
  </section>;
}
