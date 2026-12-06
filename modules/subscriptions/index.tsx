"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Button } from "@/components/ui/button";
import CreateSubscriptionDialog from "./components/create-subscription-dialog";
import SubscriptionList from "./components/subscription-list";
import { initialSubscriptions } from "./data/subscriptions";
import type { Subscription } from "./schema";

export default function SubscriptionsModule() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleSubscriptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return subscriptions.filter((subscription) =>
      [
        subscription.organizationName,
        subscription.organizationSlug,
        subscription.plan,
        subscription.status,
        subscription.billingCycle,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search, subscriptions]);

  function createSubscription(subscription: Subscription) {
    setSubscriptions((current) => [subscription, ...current]);
    setIsCreateOpen(false);
    setNotice(`${subscription.organizationName} subscription created`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Subscriptions"
        searchPlaceholder="Search subscriptions..."
      />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">
              PLATFORM DIRECTORY
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Subscriptions
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Manage plan assignments and subscription lifecycle changes.
            </p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="shrink-0 bg-primary text-xs">
            <Plus />
            Create subscription
          </Button>
        </section>

        <SubscriptionList subscriptions={visibleSubscriptions} search={search} />
      </main>

      <CreateSubscriptionDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        subscriptions={subscriptions}
        onCreate={createSubscription}
      />
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg"
        >
          {notice}
        </div>
      )}
    </>
  );
}