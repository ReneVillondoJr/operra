"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import { useReports } from "../hooks/use-reports";
import ReportList from "./report-list";
import ReportMetrics from "./report-metrics";

export default function ReportsContent() {
  const { search, setSearch, filter, setFilter, visibleReports, refreshReport } = useReports();

  return (
    <>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Reports"
        searchPlaceholder="Search reports..."
      />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">WORKSPACE INSIGHTS</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Reports</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Monitor conversation volume, team performance, and customer trends.
          </p>
        </section>
        <ReportMetrics reports={visibleReports} />
        <ReportList
          reports={visibleReports}
          search={search}
          filter={filter}
          onFilterChange={setFilter}
          onRefresh={refreshReport}
        />
      </main>
    </>
  );
}
