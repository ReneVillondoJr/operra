export type SubscriptionPlan = "Scale" | "Growth" | "Starter";
export type SubscriptionStatus = "Active" | "Trial" | "Past due" | "Canceled";
export type BillingCycle = "Monthly" | "Annual";

export type Subscription = {
  id: string;
  organizationName: string;
  organizationSlug: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  amount: number;
  seats: number;
  renewalDate: string;
};