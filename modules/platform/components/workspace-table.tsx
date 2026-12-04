import { ArrowDownUp, ArrowUpRight, Check, ChevronDown, CreditCard, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PlatformWorkspace } from "../schema";

const statusStyle: Record<PlatformWorkspace["status"], string> = {
  Healthy: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Trial: "border-amber-200 bg-amber-50 text-amber-700",
  "Needs attention": "border-rose-200 bg-rose-50 text-rose-700",
};

type WorkspaceTableProps = {
  workspaces: PlatformWorkspace[];
  totalCount: number;
  query: string;
  onQueryChange: (query: string) => void;
  filter: string;
  onFilterChange: (filter: string) => void;
  onExport: () => void;
  onOpenWorkspace: (slug: string) => void;
};

export default function WorkspaceTable({
  workspaces,
  totalCount,
  query,
  onQueryChange,
  filter,
  onFilterChange,
  onExport,
  onOpenWorkspace,
}: WorkspaceTableProps) {
  return <section className="app-card overflow-hidden">
    <div className="app-panel-heading">
      <div><h2 className="text-sm font-semibold">Workspaces</h2><p className="mt-1 text-[10px] text-muted-foreground">Review customer accounts and their current plan.</p></div>
      <Button type="button" variant="outline" size="sm" onClick={onExport} className="h-8 gap-1.5 text-[10px]"><ArrowDownUp className="size-3.5" />Export</Button>
    </div>
    <div className="flex flex-col gap-2 border-y bg-slate-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs"><Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search workspaces" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search workspaces..." className="h-9 border-slate-200 bg-white pl-9 text-[11px]" /></div>
      <label className="flex items-center gap-2 text-[10px] text-muted-foreground">Status <span className="relative">
        <select aria-label="Filter workspaces by status" value={filter} onChange={(event) => onFilterChange(event.target.value)} className="h-9 appearance-none rounded-md border border-slate-200 bg-white py-1 pl-3 pr-8 text-[10px] font-medium text-slate-700 outline-none focus:ring-2 focus:ring-ring">
          <option>All workspaces</option><option>Healthy</option><option>Trial</option><option>Needs attention</option>
        </select><ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-3 -translate-y-1/2" />
      </span></label>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left">
        <thead><tr className="border-b bg-white text-[9px] font-semibold uppercase tracking-[.08em] text-muted-foreground"><th className="px-5 py-3">Workspace</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Members</th><th className="px-4 py-3">Conversations</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {workspaces.map((workspace) => <tr key={workspace.slug} className="border-b last:border-b-0 hover:bg-slate-50/70">
            <td className="px-5 py-3.5"><div className="flex items-center gap-3"><span className={`grid size-9 place-items-center rounded-lg text-[10px] font-bold ${workspace.color}`}>{workspace.initials}</span><span><strong className="block text-[11px] font-semibold text-slate-800">{workspace.name}</strong><small className="mt-0.5 block text-[9px] text-muted-foreground">/{workspace.slug}</small></span></div></td>
            <td className="px-4 py-3.5"><span className="inline-flex items-center gap-1.5 text-[10px] font-medium"><CreditCard className="size-3.5 text-muted-foreground" />{workspace.plan}</span></td>
            <td className="px-4 py-3.5 text-[10px] text-slate-700">{workspace.members}</td><td className="px-4 py-3.5 text-[10px] text-slate-700">{workspace.conversations.toLocaleString()}</td>
            <td className="px-4 py-3.5"><Badge variant="outline" className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${statusStyle[workspace.status]}`}>{workspace.status === "Healthy" && <Check className="mr-1 size-3" />}{workspace.status}</Badge></td>
            <td className="px-4 py-3.5"><Button type="button" variant="ghost" size="icon-sm" aria-label={`Open ${workspace.name}`} onClick={() => onOpenWorkspace(workspace.slug)}><ArrowUpRight className="size-4" /></Button></td>
          </tr>)}
          {workspaces.length === 0 && <tr><td colSpan={6} className="px-5 py-12 text-center text-xs text-muted-foreground">No workspaces match your search.</td></tr>}
        </tbody>
      </table>
    </div>
    <div className="flex items-center justify-between border-t px-5 py-3 text-[9px] text-muted-foreground"><span>Showing {workspaces.length} of {totalCount} workspaces</span><span>Updated just now</span></div>
  </section>;
}
