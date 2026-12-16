import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Invoice, InvoiceStatus, InvoiceStatusFilter } from "../schema";
import InvoiceFilters from "./invoice-filters";

const statusStyles: Record<InvoiceStatus, string> = {
  Paid: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Open: "border-blue-200 bg-blue-50 text-blue-700",
  "Past due": "border-rose-200 bg-rose-50 text-rose-700",
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function InvoiceTable({
  invoices,
  search,
  status,
  hasFilters,
  onSearchChange,
  onStatusChange,
  onClear,
  onSelect,
}: {
  invoices: Invoice[];
  search: string;
  status: InvoiceStatusFilter;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: InvoiceStatusFilter) => void;
  onClear: () => void;
  onSelect: (invoice: Invoice) => void;
}) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="border-b px-4 py-3">
        <h2 className="text-xs font-semibold text-slate-800">Invoice history</h2>
        <p className="mt-1 text-[10px] text-muted-foreground">
          Review charges and payment status for this account.
        </p>
      </div>
      <InvoiceFilters
        search={search}
        status={status}
        hasFilters={hasFilters}
        onSearchChange={onSearchChange}
        onStatusChange={onStatusChange}
        onClear={onClear}
      />
      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-[700px]">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Invoice</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead>Due date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5 text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="max-w-72 whitespace-normal pl-5">
                  <span className="font-medium text-slate-800">{invoice.id}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{invoice.description}</span>
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {formatDate(invoice.issuedAt)}
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {formatDate(invoice.dueAt)}
                </TableCell>
                <TableCell className="whitespace-nowrap font-medium">{formatCurrency(invoice.amount)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusStyles[invoice.status]}>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="pr-5 text-right">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onSelect(invoice)}
                    aria-label={`View details for invoice ${invoice.id}`}
                    className="h-8 text-xs"
                  >
                    <Eye className="size-3.5" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {invoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  No invoices match {search ? `“${search}”` : "these filters"}.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
