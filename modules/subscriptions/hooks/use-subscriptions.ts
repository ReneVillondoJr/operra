"use client";

import { useMemo, useState } from "react";
import { initialSubscriptions } from "../data/subscriptions";

export function useSubscriptions() {
  const [search, setSearch] = useState("");
  const visibleSubscriptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return initialSubscriptions.filter((subscription) =>
      [
        subscription.organizationName,
        subscription.organizationSlug,
        subscription.plan,
        subscription.status,
        subscription.billingCycle,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return { search, setSearch, visibleSubscriptions };
}
