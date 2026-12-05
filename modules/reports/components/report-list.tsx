"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Report } from "../schema";

const statusStyles: Record<Report["status"], string> = {
  Ready: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Generating: "border-amber-200 bg-amber-50 text-amber-700",
  Scheduled: "border-violet-200 bg-violet-50 text-violet-700",
};

export default function ReportList({
  reports,
  search,
  filter,
  onFilterChange,
  onRefresh,
}: {
  reports: Report[];
  search: string;
  filter: "all" | "ready" | "scheduled";
  onFilterChange: (filter: "all" | "ready" | "scheduled") => void;
  onRefresh: (reportName: string) => void;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="flex flex-wrap gap-1 border-b p-3">
          {(["all", "ready", "scheduled"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              variant={filter === item ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onFilterChange(item)}
              className="h-8 rounded-md text-[11px]"
            >
              {item === "all" ? "All reports" : item === "ready" ? "Ready" : "Scheduled"}
            </Button>
          ))}
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Report</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.name}>
                <TableCell className="max-w-md whitespace-normal pl-5">
                  <span className="font-medium text-slate-800">{report.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{report.description}</span>
                </TableCell>
                <TableCell>{report.category}</TableCell>
                <TableCell>{report.period}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusStyles[report.status]}>{report.status}</Badge>
                </TableCell>
                <TableCell className="pr-5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={report.status === "Generating"}
                    onClick={() => onRefresh(report.name)}
                    className="h-8 text-[11px]"
                  >
                    {report.status === "Generating" ? "Generating..." : "Refresh"}
                  </Button>
                  <span className="mt-1 block text-[10px] text-muted-foreground">{report.updated}</span>
                </TableCell>
              </TableRow>
            ))}
            {reports.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-muted-foreground">
                  No reports match “{search}”.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
