import { ArrowUpRight, Building2, CircleAlert, UsersRound } from "lucide-react";
import type { PlatformWorkspace } from "../schema";

function MetricCard({ label, value, caption, icon: Icon }: {
  label: string;
  value: string;
  caption: string;
  icon: typeof Building2;
}) {
  return <article className="app-card p-4 sm:p-5">
    <div className="flex items-start justify-between"><p className="text-[11px] font-medium text-muted-foreground">{label}</p><span className="grid size-8 place-items-center rounded-lg bg-accent text-primary"><Icon className="size-4" /></span></div>
    <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
    <p className="mt-1 text-[10px] text-muted-foreground">{caption}</p>
  </article>;
}

export default function PlatformMetrics({ workspaces }: { workspaces: PlatformWorkspace[] }) {
  const activeMembers = workspaces.reduce((sum, workspace) => sum + workspace.members, 0);
  const conversations = workspaces.reduce((sum, workspace) => sum + workspace.conversations, 0);
  const attentionCount = workspaces.filter((workspace) => workspace.status === "Needs attention").length;

  return <section aria-label="Platform metrics" className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
    <MetricCard label="Total workspaces" value={`${workspaces.length}`} caption="Across all plans" icon={Building2} />
    <MetricCard label="Active members" value={`${activeMembers}`} caption="Seats currently in use" icon={UsersRound} />
    <MetricCard label="Monthly conversations" value={`${(conversations / 1000).toFixed(1)}k`} caption="Across every workspace" icon={ArrowUpRight} />
    <MetricCard label="Needs attention" value={`${attentionCount}`} caption="Workspace health alerts" icon={CircleAlert} />
  </section>;
}
