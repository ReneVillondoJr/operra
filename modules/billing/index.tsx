"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Button } from "@/components/ui/button";
import BillingMetrics from "./components/billing-metrics";
import InvoiceDetailsDialog from "./components/invoice-details-dialog";
import InvoiceTable from "./components/invoice-table";
import PaymentMethodCard from "./components/payment-method-card";
import { useBilling } from "./hooks/use-billing";
import type { Invoice } from "./schema";

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export default function BillingModule() {
  const { search, setSearch, status, setStatus, visibleInvoices, clearFilters } = useBilling();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const hasFilters = Boolean(search.trim()) || status !== "all";

  function exportInvoices() {
    const columns = ["Invoice ID", "Description", "Issued", "Due", "Amount", "Status", "Payment method"];
    const rows = visibleInvoices.map((invoice) => [
      invoice.id,
      invoice.description,
      invoice.issuedAt,
      invoice.dueAt,
      invoice.amount.toFixed(2),
      invoice.status,
      invoice.paymentMethod,
    ]);
    const csv = [columns, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "invoices.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Billing"
        sectionLabel="Administration"
        searchPlaceholder="Search invoices..."
      />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">
              ADMINISTRATION
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Billing
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Review account charges, invoices, and payment details.
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Showing sample billing data; live payment data is not connected yet.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={exportInvoices}
            disabled={visibleInvoices.length === 0}
            className="shrink-0 text-xs"
          >
            <Download className="size-3.5" />
            Export CSV
          </Button>
        </section>

        <BillingMetrics invoices={visibleInvoices} />
        <div className="mb-5">
          <PaymentMethodCard />
        </div>
        <InvoiceTable
          invoices={visibleInvoices}
          search={search}
          status={status}
          hasFilters={hasFilters}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onClear={clearFilters}
          onSelect={setSelectedInvoice}
        />
      </main>
      <InvoiceDetailsDialog
        invoice={selectedInvoice}
        onOpenChange={(open) => {
          if (!open) setSelectedInvoice(null);
        }}
      />
    </>
  );
}
