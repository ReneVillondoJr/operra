import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Subscription, SubscriptionStatus } from "../schema";

const statusStyles: Record<SubscriptionStatus, string> = {
  Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Trial: "border-amber-200 bg-amber-50 text-amber-700",
  "Past due": "border-rose-200 bg-rose-50 text-rose-700",
  Canceled: "border-slate-200 bg-slate-50 text-slate-600",
};

function formatAmount(subscription: Subscription) {
  if (subscription.amount === 0) return "Free trial";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(subscription.amount);
}

function formatRenewalDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function SubscriptionList({
  subscriptions,
  search,
}: {
  subscriptions: Subscription[];
  search: string;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Organization</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Billing</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead>Renewal</TableHead>
              <TableHead className="pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions.map((subscription) => (
              <TableRow key={subscription.id}>
                <TableCell className="pl-5">
                  <span className="font-medium text-slate-800">{subscription.organizationName}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    /{subscription.organizationSlug}
                  </span>
                </TableCell>
                <TableCell>{subscription.plan}</TableCell>
                <TableCell>
                  <span className="block text-xs font-medium">{formatAmount(subscription)}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {subscription.billingCycle}
                  </span>
                </TableCell>
                <TableCell>{subscription.seats}</TableCell>
                <TableCell>{formatRenewalDate(subscription.renewalDate)}</TableCell>
                <TableCell className="pr-5">
                  <Badge variant="outline" className={statusStyles[subscription.status]}>
                    {subscription.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {subscriptions.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-muted-foreground">
                  No subscriptions match &quot;{search}&quot;.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
