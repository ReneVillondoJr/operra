import { UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Member, MemberFilter } from "../schema";

const filters: { value: MemberFilter; label: string }[] = [
  { value: "all", label: "All members" },
  { value: "active", label: "Active" },
  { value: "invited", label: "Invited" },
];

export default function MemberList({ members, visibleMembers, filter, onFilterChange }: {
  members: Member[];
  visibleMembers: Member[];
  filter: MemberFilter;
  onFilterChange: (filter: MemberFilter) => void;
}) {
  function countFor(value: MemberFilter) {
    if (value === "all") return members.length;
    return members.filter((member) => member.status.toLowerCase() === value).length;
  }

  return (
    <Card className="app-card gap-0 overflow-hidden py-0">
      <div className="app-panel-heading border-b">
        <div><h2 className="text-xs font-semibold text-slate-800">Team members</h2><p className="mt-1 text-[10px] text-muted-foreground">{visibleMembers.length} {visibleMembers.length === 1 ? "person" : "people"}</p></div>
        <span className="grid size-8 place-items-center rounded-lg bg-violet-50 text-violet-600"><UsersRound className="size-4" /></span>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b px-3 py-2">
        {filters.map((item) => (
          <Button key={item.value} type="button" variant={filter === item.value ? "secondary" : "ghost"} size="sm" onClick={() => onFilterChange(item.value)} className={`h-7 shrink-0 gap-1.5 px-2.5 text-[10px] ${filter === item.value ? "bg-violet-50 text-violet-700 hover:bg-violet-100" : "text-muted-foreground"}`}>
            {item.label}<span className="text-[9px] opacity-70">{countFor(item.value)}</span>
          </Button>
        ))}
      </div>
      <div className="hidden grid-cols-[minmax(0,1.7fr)_minmax(100px,.7fr)_minmax(110px,.7fr)] gap-4 border-b bg-slate-50/70 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground sm:grid sm:px-5">
        <span>Name</span><span>Role</span><span>Status</span>
      </div>
      <div className="divide-y">
        {visibleMembers.map((member) => (
          <div key={member.id} className="grid gap-2 px-4 py-3.5 sm:grid-cols-[minmax(0,1.7fr)_minmax(100px,.7fr)_minmax(110px,.7fr)] sm:items-center sm:gap-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-800">{member.initials}</span>
              <div className="min-w-0"><strong className="block truncate text-[11px] text-slate-800">{member.name}</strong><span className="block truncate text-[9px] text-muted-foreground">{member.email}</span></div>
            </div>
            <div className="flex items-center justify-between sm:block"><span className="text-[9px] text-muted-foreground sm:hidden">Role</span><Badge variant="secondary" className="h-5 rounded-md bg-slate-100 px-2 text-[8px] text-slate-600">{member.role}</Badge></div>
            <div className="flex items-center justify-between sm:block"><span className="text-[9px] text-muted-foreground sm:hidden">Status</span><Badge variant="secondary" className={`h-5 rounded-md px-2 text-[8px] ${member.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{member.status === "Invited" ? "Invitation pending" : member.status}</Badge></div>
          </div>
        ))}
        {visibleMembers.length === 0 && <p className="px-4 py-12 text-center text-[10px] text-muted-foreground">No members match. Try another filter or search.</p>}
      </div>
    </Card>
  );
}
