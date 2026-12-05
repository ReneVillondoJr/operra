"use client";

import { useMemo, useState } from "react";
import { reports as initialReports } from "../data/reports";
import type { Report } from "../schema";

export function useReports() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "ready" | "scheduled">("all");

  const visibleReports = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reports.filter((report) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "ready" && report.status === "Ready") ||
        (filter === "scheduled" && report.status === "Scheduled");
      const matchesSearch =
        !query ||
        [report.name, report.description, report.category, report.period].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesFilter && matchesSearch;
    });
  }, [filter, reports, search]);

  function refreshReport(reportName: string) {
    setReports((current) =>
      current.map((report) =>
        report.name === reportName
          ? { ...report, status: "Generating", updated: "In progress" }
          : report,
      ),
    );

    window.setTimeout(() => {
      setReports((current) =>
        current.map((report) =>
          report.name === reportName
            ? { ...report, status: "Ready", updated: "Just now" }
            : report,
        ),
      );
    }, 900);
  }

  return {
    search,
    setSearch,
    filter,
    setFilter,
    visibleReports,
    refreshReport,
  };
}
