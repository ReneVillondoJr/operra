import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { InvoiceStatusFilter } from "../schema";

export default function InvoiceFilters({
  search,
  status,
  hasFilters,
  onSearchChange,
  onStatusChange,
  onClear,
}: {
  search: string;
  status: InvoiceStatusFilter;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: InvoiceStatusFilter) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b p-3">
      <label className="min-w-52 flex-1 sm:max-w-xs">
        <span className="sr-only">Search invoices</span>
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search invoice, description, or method..."
          className="h-8 text-xs"
        />
      </label>
      <label className="sr-only" htmlFor="invoice-status">Filter by invoice status</label>
      <select
        id="invoice-status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as InvoiceStatusFilter)}
        className="h-8 rounded-lg border border-input bg-background px-2.5 text-xs text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="all">All statuses</option>
        <option value="Paid">Paid</option>
        <option value="Open">Open</option>
        <option value="Past due">Past due</option>
      </select>
      {hasFilters && (
        <Button type="button" variant="ghost" size="sm" onClick={onClear} className="h-8 text-xs">
          <RotateCcw className="size-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}
