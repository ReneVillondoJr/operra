"use client";

import { useMemo, useState } from "react";
import { customers as initialCustomers, type Customer } from "../schema";

export function useClients() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return customers.filter((customer) =>
      [customer.name, customer.company, customer.email].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [customers, search]);

  function createCustomer(customer: Customer) {
    setCustomers((current) => [customer, ...current]);
    setIsCreateOpen(false);
    setNotice(`${customer.name} added`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return {
    createCustomer,
    customers,
    isCreateOpen,
    notice,
    search,
    setIsCreateOpen,
    setSearch,
    visibleCustomers,
  };
}
