import { UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Ticket, TicketFilterValue } from "../schema";

const filters: { value: TicketFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "mine", label: "Mine" },
  { value: "unassigned", label: "Unassigned" },
  { value: "urgent", label: "Urgent" },
];

const avatarColors = {
  peach: "bg-orange-100 text-orange-800",
  lavender: "bg-violet-100 text-violet-800",
  mint: "bg-emerald-100 text-emerald-800",
  blue: "bg-blue-100 text-blue-800",
};

export default function TicketList({
  tickets,
  filter,
  search,
  onFilterChange,
  onToggleAssignment,
  onToggleStatus,
  countFor,
}: {
  tickets: Ticket[];
  filter: TicketFilterValue;
  search: string;
  onFilterChange: (filter: TicketFilterValue) => void;
  onToggleAssignment: (id: string) => void;
  onToggleStatus: (id: string) => void;
  countFor: (filter: TicketFilterValue) => number;
}) {
  return (
    <Card className="app-card gap-0 overflow-hidden py-0">
      <div className="app-panel-heading">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-semibold text-slate-800">Support requests</h2>
            <Badge variant="secondary" className="h-5 rounded-md bg-violet-50 text-[9px] text-violet-700">{tickets.length} shown</Badge>
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">Prioritize and assign customer work.</p>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b px-3 py-2">
        {filters.map((item) => (
          <Button key={item.value} type="button" variant={filter === item.value ? "secondary" : "ghost"} size="sm" onClick={() => onFilterChange(item.value)} className={`h-8 shrink-0 gap-1.5 px-2 text-[10px] ${filter === item.value ? "bg-violet-50 text-violet-700 hover:bg-violet-100" : "text-muted-foreground"}`}>
            {item.label}<span className="text-[9px] opacity-70">{countFor(item.value)}</span>
          </Button>
        ))}
      </div>
      <Table className="min-w-[720px]">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-9 pl-5 text-[8px] font-semibold tracking-wider text-muted-foreground">REQUESTER</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">SUBJECT</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">PRIORITY</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">STATUS</TableHead>
            <TableHead className="pr-5 text-right text-[8px] font-semibold tracking-wider text-muted-foreground">ASSIGNMENT</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id} className="h-[62px]">
              <TableCell className="pl-5">
                <div className="flex items-center gap-2.5">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-bold ${avatarColors[ticket.color]}`}>{ticket.initials}</span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <strong className="max-w-40 truncate text-[10px] font-semibold text-slate-700">{ticket.name}</strong>
                    <small className="max-w-40 truncate text-[9px] text-muted-foreground">{ticket.company}</small>
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <span className="flex min-w-0 flex-col gap-1">
                  <strong className="max-w-64 truncate text-[10px] font-medium text-slate-700">{ticket.subject}</strong>
                  <small className="text-[9px] text-muted-foreground">{ticket.id}<span className="px-1 text-border">·</span>{ticket.time}</small>
                </span>
              </TableCell>
              <TableCell>
                <span className={`inline-flex items-center gap-1.5 text-[9px] ${ticket.priority === "Urgent" ? "text-rose-600" : ticket.priority === "High" ? "text-orange-600" : "text-muted-foreground"}`}>
                  <i className={`size-1.5 rounded-full ${ticket.priority === "Urgent" ? "bg-rose-500" : ticket.priority === "High" ? "bg-orange-400" : "bg-slate-400"}`} />{ticket.priority}
                </span>
              </TableCell>
              <TableCell>
                <Button type="button" variant="ghost" size="sm" onClick={() => onToggleStatus(ticket.id)} className="h-7 px-0">
                  <Badge variant="secondary" className={`h-5 rounded-md px-2 text-[9px] ${ticket.status === "Open" ? "bg-indigo-50 text-indigo-700" : "bg-amber-50 text-amber-700"}`}>{ticket.status}</Badge>
                </Button>
              </TableCell>
              <TableCell className="pr-5 text-right">
                <Button type="button" variant={ticket.assignee === "Sarah Chen" ? "secondary" : "ghost"} size="icon-sm" onClick={() => onToggleAssignment(ticket.id)} aria-label={ticket.assignee === "Sarah Chen" ? `Unassign ${ticket.subject}` : `Assign ${ticket.subject} to Sarah`} title={ticket.assignee === "Sarah Chen" ? "Unassign from Sarah Chen" : "Assign to Sarah Chen"} className="text-muted-foreground">
                  {ticket.assignee === "Sarah Chen" ? <UserRoundCheck /> : <UserRoundPlus />}
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {tickets.length === 0 && (
            <TableRow><TableCell colSpan={5} className="h-28 text-center text-xs text-muted-foreground">No tickets match “{search || filter}”.</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
