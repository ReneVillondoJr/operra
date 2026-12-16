import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Invoice } from "../schema";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function InvoiceDetailsDialog({
  invoice,
  onOpenChange,
}: {
  invoice: Invoice | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={invoice !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{invoice?.id ?? "Invoice details"}</DialogTitle>
          <DialogDescription>Charge details and payment status for this invoice.</DialogDescription>
        </DialogHeader>
        {invoice && (
          <dl className="grid gap-3 rounded-lg border bg-muted/30 p-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Description</dt>
              <dd className="mt-1 font-medium">{invoice.description}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Status</dt>
              <dd className="mt-1 font-medium">{invoice.status}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Amount</dt>
              <dd className="mt-1 font-medium">{formatCurrency(invoice.amount)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Payment method</dt>
              <dd className="mt-1 font-medium">{invoice.paymentMethod}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Issued</dt>
              <dd className="mt-1 font-medium">{formatDate(invoice.issuedAt)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Due date</dt>
              <dd className="mt-1 font-medium">{formatDate(invoice.dueAt)}</dd>
            </div>
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}
