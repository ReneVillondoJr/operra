import { CircleDollarSign, FileText, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Invoice } from "../schema";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function BillingMetrics({ invoices }: { invoices: Invoice[] }) {
  const metrics = [
    {
      label: "Invoices shown",
      value: invoices.length.toString(),
      icon: FileText,
      iconClass: "bg-violet-50 text-violet-700",
    },
    {
      label: "Paid",
      value: formatCurrency(
        invoices.reduce((total, invoice) => total + (invoice.status === "Paid" ? invoice.amount : 0), 0),
      ),
      icon: CircleDollarSign,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Outstanding",
      value: formatCurrency(
        invoices.reduce((total, invoice) => total + (invoice.status === "Paid" ? 0 : invoice.amount), 0),
      ),
      icon: Wallet,
      iconClass: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-3">
      {metrics.map(({ label, value, icon: Icon, iconClass }) => (
        <Card key={label} className="gap-0 py-0">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-[10px] text-muted-foreground">{label}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-slate-800">{value}</p>
            </div>
            <span className={`grid size-9 place-items-center rounded-lg ${iconClass}`}>
              <Icon className="size-4" />
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
