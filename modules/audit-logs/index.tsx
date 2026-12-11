"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeaderNavbar from "@/components/layouts/header-navbar";
import AuditLogDetailsDialog from "./components/audit-log-details-dialog";
import AuditLogMetrics from "./components/audit-log-metrics";
import AuditLogTable from "./components/audit-log-table";
import { useAuditLogs } from "./hooks/use-audit-logs";
import type { AuditLog } from "./schema";

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export default function AuditLogsModule() {
  const {
    search,
    setSearch,
    category,
    setCategory,
    outcome,
    setOutcome,
    visibleAuditLogs,
    clearFilters,
  } = useAuditLogs();
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const hasFilters = Boolean(search.trim()) || category !== "all" || outcome !== "all";

  function exportLogs() {
    const columns = ["Event ID", "Timestamp", "Actor", "Actor identifier", "Action", "Target", "Category", "Outcome", "IP address", "Summary"];
    const rows = visibleAuditLogs.map((log) => [
      log.id,
      log.timestamp,
      log.actor,
      log.email,
      log.action,
      log.target,
      log.category,
      log.outcome,
      log.ipAddress,
      log.summary,
    ]);
    const csv = [columns, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "audit-logs.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Audit logs"
        sectionLabel="Administration"
        searchPlaceholder="Search audit logs..."
      />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">
              ADMINISTRATION
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Audit logs
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Review account and workspace activity, including security events and access changes.
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Showing sample events; live audit data is not connected yet.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={exportLogs}
            disabled={visibleAuditLogs.length === 0}
            className="shrink-0 text-xs"
          >
            <Download className="size-3.5" />
            Export CSV
          </Button>
        </section>

        <AuditLogMetrics logs={visibleAuditLogs} />
        <AuditLogTable
          logs={visibleAuditLogs}
          search={search}
          category={category}
          outcome={outcome}
          hasFilters={hasFilters}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onOutcomeChange={setOutcome}
          onClear={clearFilters}
          onSelect={setSelectedLog}
        />
      </main>
      <AuditLogDetailsDialog
        log={selectedLog}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null);
        }}
      />
    </>
  );
}
