import Link from "next/link";
import { ArrowRight, Filter, UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { DashboardTicket, TicketFilter } from "../schema";

const tabs: { value: TicketFilter; label: string; count: string }[] = [
  { value: "all", label: "All", count: "24" },
  { value: "mine", label: "Mine", count: "8" },
  { value: "unassigned", label: "Unassigned", count: "4" },
];

function Avatar({ initials, color }: { initials: string; color: DashboardTicket["color"] }) {
  const colors = { peach: "bg-orange-100 text-orange-800", lavender: "bg-violet-100 text-violet-800", mint: "bg-emerald-100 text-emerald-800", blue: "bg-blue-100 text-blue-800" };
  return <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-bold ${colors[color]}`}>{initials}</span>;
}

export default function ConversationTable({ tickets, filter, onFilterChange, onToggleAssignment }: {
  tickets: DashboardTicket[];
  filter: TicketFilter;
  onFilterChange: (filter: TicketFilter) => void;
  onToggleAssignment: (ticketId: string) => void;
}) {
  return (
    <Card className="app-card min-w-0 gap-0 py-0" id="inbox">
      <div className="app-panel-heading">
        <div><div className="flex items-center gap-2"><h2 className="text-xs font-semibold text-slate-800">Recent conversations</h2><Badge variant="secondary" className="h-5 rounded-md bg-violet-50 text-[9px] text-violet-700">{tickets.length} shown</Badge></div><p className="mt-1 text-[10px] text-muted-foreground">Stay on top of what your customers need.</p></div>
        <Link href="/workspace/northstar-studio/inbox" className="app-inline-link shrink-0">View all <ArrowRight className="size-3.5" /></Link>
      </div>
      <div className="app-toolbar">
        <div className="flex h-full items-center gap-1">
          {tabs.map((tab) => <Button key={tab.value} variant={filter === tab.value ? "secondary" : "ghost"} size="sm" onClick={() => onFilterChange(tab.value)} className={`h-8 gap-1.5 px-2 text-[10px] ${filter === tab.value ? "bg-violet-50 text-violet-700 hover:bg-violet-100" : "text-muted-foreground"}`}><span>{tab.label}</span><span className="text-[9px] opacity-70">{tab.count}</span></Button>)}
        </div>
        <Button variant={filter === "urgent" ? "secondary" : "outline"} size="sm" onClick={() => onFilterChange(filter === "urgent" ? "all" : "urgent")} className="h-7 gap-1.5 px-2 text-[10px]"><Filter className="size-3.5" />{filter === "urgent" ? "Urgent only" : "Filter"}</Button>
      </div>
      <Table className="min-w-[640px]">
        <TableHeader><TableRow className="hover:bg-transparent"><TableHead className="h-9 pl-4 text-[8px] font-semibold tracking-wider text-muted-foreground">REQUESTER</TableHead><TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">SUBJECT</TableHead><TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">PRIORITY</TableHead><TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">STATUS</TableHead><TableHead className="w-10" /></TableRow></TableHeader>
        <TableBody>
          {tickets.map((ticket) => <TableRow key={ticket.id} className="h-[60px] border-b last:border-0">
            <TableCell className="pl-4"><div className="flex items-center gap-2"><Avatar initials={ticket.initials} color={ticket.color} /><span className="flex min-w-0 flex-col gap-1"><strong className="max-w-36 truncate text-[10px] font-semibold text-slate-700">{ticket.name}</strong><small className="max-w-36 truncate text-[9px] text-muted-foreground">{ticket.company}</small></span></div></TableCell>
            <TableCell><span className="flex min-w-0 flex-col gap-1"><strong className="max-w-56 truncate text-[10px] font-medium text-slate-700">{ticket.subject}</strong><small className="text-[9px] text-muted-foreground">{ticket.id}<span className="px-1 text-border">·</span>{ticket.time}</small></span></TableCell>
            <TableCell><span className={`inline-flex items-center gap-1.5 text-[9px] ${ticket.priority === "Urgent" ? "text-rose-600" : ticket.priority === "High" ? "text-orange-600" : "text-muted-foreground"}`}><i className={`size-1.5 rounded-full ${ticket.priority === "Urgent" ? "bg-rose-500" : ticket.priority === "High" ? "bg-orange-400" : "bg-slate-400"}`} />{ticket.priority}</span></TableCell>
            <TableCell><Badge variant="secondary" className={`h-5 rounded-md px-2 text-[9px] ${ticket.status === "Open" ? "bg-indigo-50 text-indigo-700" : "bg-amber-50 text-amber-700"}`}>{ticket.status}</Badge></TableCell>
            <TableCell><Button variant={ticket.assignee === "Sarah Chen" ? "secondary" : "ghost"} size="icon-sm" onClick={() => onToggleAssignment(ticket.id)} aria-label={ticket.assignee === "Sarah Chen" ? `Unassign ${ticket.subject}` : `Assign ${ticket.subject} to Sarah`} title={ticket.assignee === "Sarah Chen" ? "Unassign from Sarah Chen" : "Assign to Sarah Chen"} className="text-muted-foreground">{ticket.assignee === "Sarah Chen" ? <UserRoundCheck /> : <UserRoundPlus />}</Button></TableCell>
          </TableRow>)}
          {tickets.length === 0 && <TableRow><TableCell colSpan={5} className="h-24 text-center text-xs text-muted-foreground">No conversations match. Try another tab or search.</TableCell></TableRow>}
        </TableBody>
      </Table>
      <Link href="/workspace/northstar-studio/inbox" className="app-inline-link justify-center border-t py-3 sm:hidden">View all conversations <ArrowRight className="size-3.5" /></Link>
    </Card>
  );
}
