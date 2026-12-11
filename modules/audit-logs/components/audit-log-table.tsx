import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AuditLog } from "../schema";
import AuditLogFilters from "./audit-log-filters";
import type { AuditLogCategoryFilter, AuditLogOutcomeFilter } from "../schema";

function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(timestamp));
}

export default function AuditLogTable({
  logs,
  search,
  category,
  outcome,
  hasFilters,
  onSearchChange,
  onCategoryChange,
  onOutcomeChange,
  onClear,
  onSelect,
}: {
  logs: AuditLog[];
  search: string;
  category: AuditLogCategoryFilter;
  outcome: AuditLogOutcomeFilter;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: AuditLogCategoryFilter) => void;
  onOutcomeChange: (value: AuditLogOutcomeFilter) => void;
  onClear: () => void;
  onSelect: (log: AuditLog) => void;
}) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="border-b px-4 py-3">
        <h2 className="text-xs font-semibold text-slate-800">Activity history</h2>
        <p className="mt-1 text-[10px] text-muted-foreground">
          Review who did what and when across this workspace.
        </p>
      </div>
      <AuditLogFilters
        search={search}
        category={category}
        outcome={outcome}
        hasFilters={hasFilters}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
        onOutcomeChange={onOutcomeChange}
        onClear={onClear}
      />
      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Event</TableHead>
              <TableHead>Actor</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Outcome</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="pr-5 text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="max-w-72 whitespace-normal pl-5">
                  <span className="font-medium text-slate-800">{log.action}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{log.target}</span>
                </TableCell>
                <TableCell>
                  <span className="block font-medium text-slate-700">{log.actor}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{log.email}</span>
                </TableCell>
                <TableCell>{log.category}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={log.outcome === "Blocked"
                      ? "border-rose-200 bg-rose-50 text-rose-700"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"}
                  >
                    {log.outcome}
                  </Badge>
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {formatTimestamp(log.timestamp)}
                </TableCell>
                <TableCell className="pr-5 text-right">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onSelect(log)}
                    aria-label={`View details for ${log.action}`}
                    className="h-8 text-xs"
                  >
                    <Eye className="size-3.5" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {logs.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  No audit events match {search ? `“${search}”` : "these filters"}.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
