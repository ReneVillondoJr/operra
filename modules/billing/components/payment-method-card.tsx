import { CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function PaymentMethodCard() {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-700">
            <CreditCard className="size-4" />
          </span>
          <div>
            <h2 className="text-xs font-semibold text-slate-800">Default payment method</h2>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Visa ending in 4242 · Expires 08/2028
            </p>
          </div>
        </div>
        <p className="text-[10px] text-muted-foreground">Sample payment details</p>
      </CardContent>
    </Card>
  );
}
