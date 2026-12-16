"use client";

import { useMemo, useState } from "react";
import { invoices as initialInvoices } from "../data/invoices";
import type { InvoiceStatusFilter } from "../schema";

export function useBilling() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<InvoiceStatusFilter>("all");

  const visibleInvoices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return initialInvoices.filter((invoice) => {
      const matchesStatus = status === "all" || invoice.status === status;
      const matchesSearch =
        !query ||
        [
          invoice.id,
          invoice.description,
          invoice.status,
          invoice.paymentMethod,
          invoice.issuedAt,
          invoice.dueAt,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [search, status]);

  function clearFilters() {
    setSearch("");
    setStatus("all");
  }

  return { search, setSearch, status, setStatus, visibleInvoices, clearFilters };
}
