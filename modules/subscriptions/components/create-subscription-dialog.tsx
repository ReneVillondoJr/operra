"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  BillingCycle,
  Subscription,
  SubscriptionPlan,
  SubscriptionStatus,
} from "../schema";

const monthlyBase: Record<SubscriptionPlan, number> = {
  Starter: 290,
  Growth: 890,
  Scale: 1490,
};

export default function CreateSubscriptionDialog({
  open,
  onOpenChange,
  subscriptions,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscriptions: Subscription[];
  onCreate: (subscription: Subscription) => void;
}) {
  const [organizationName, setOrganizationName] = useState("");
  const [plan, setPlan] = useState<SubscriptionPlan>("Starter");
  const [status, setStatus] = useState<SubscriptionStatus>("Active");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("Monthly");
  const [seats, setSeats] = useState("1");
  const [renewalDate, setRenewalDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = organizationName.trim();
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (!name || !slug) {
      setError("Enter a valid organization name.");
      return;
    }
    if (subscriptions.some((subscription) => subscription.organizationSlug === slug)) {
      setError("This organization already has a subscription.");
      return;
    }

    const amount =
      status === "Trial"
        ? 0
        : monthlyBase[plan] * (billingCycle === "Annual" ? 12 : 1);

    onCreate({
      id: `sub-${slug}-${Date.now()}`,
      organizationName: name,
      organizationSlug: slug,
      plan,
      status,
      billingCycle,
      amount,
      seats: Math.max(1, Number.parseInt(seats, 10) || 1),
      renewalDate: renewalDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    });
    setOrganizationName("");
    setPlan("Starter");
    setStatus("Active");
    setBillingCycle("Monthly");
    setSeats("1");
    setRenewalDate("");
    setError("");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setError("");
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create subscription</DialogTitle>
          <DialogDescription>
            Assign a plan and billing cycle to an organization.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="subscription-organization">Organization</Label>
            <Input
              id="subscription-organization"
              autoFocus
              required
              value={organizationName}
              onChange={(event) => setOrganizationName(event.target.value)}
              placeholder="e.g. Northstar Studio"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="subscription-plan">Plan</Label>
              <select
                id="subscription-plan"
                value={plan}
                onChange={(event) => setPlan(event.target.value as SubscriptionPlan)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Starter">Starter</option>
                <option value="Growth">Growth</option>
                <option value="Scale">Scale</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subscription-status">Status</Label>
              <select
                id="subscription-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as SubscriptionStatus)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Active">Active</option>
                <option value="Trial">Trial</option>
                <option value="Past due">Past due</option>
                <option value="Canceled">Canceled</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="subscription-cycle">Billing cycle</Label>
              <select
                id="subscription-cycle"
                value={billingCycle}
                onChange={(event) => setBillingCycle(event.target.value as BillingCycle)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Monthly">Monthly</option>
                <option value="Annual">Annual</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subscription-seats">Seats</Label>
              <Input
                id="subscription-seats"
                type="number"
                min="1"
                required
                value={seats}
                onChange={(event) => setSeats(event.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subscription-renewal">Renewal date</Label>
            <Input
              id="subscription-renewal"
              type="date"
              value={renewalDate}
              onChange={(event) => setRenewalDate(event.target.value)}
            />
          </div>
          {error && <p role="alert" className="text-[10px] text-destructive">{error}</p>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create subscription</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
