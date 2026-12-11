"use client";

import { useMemo, useState } from "react";
import { auditLogs as initialAuditLogs } from "../data/audit-logs";
import type { AuditLogCategoryFilter, AuditLogOutcomeFilter } from "../schema";

export function useAuditLogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AuditLogCategoryFilter>("all");
  const [outcome, setOutcome] = useState<AuditLogOutcomeFilter>("all");

  const visibleAuditLogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return initialAuditLogs.filter((log) => {
      const matchesCategory = category === "all" || log.category === category;
      const matchesOutcome = outcome === "all" || log.outcome === outcome;
      const matchesSearch =
        !query ||
        [log.actor, log.email, log.action, log.target, log.category, log.ipAddress].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesCategory && matchesOutcome && matchesSearch;
    });
  }, [category, outcome, search]);

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setOutcome("all");
  }

  return {
    search,
    setSearch,
    category,
    setCategory,
    outcome,
    setOutcome,
    visibleAuditLogs,
    clearFilters,
  };
}
