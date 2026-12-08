"use client";

import { useMemo, useState } from "react";
import { tickets as initialTickets } from "../data/tickets";
import type { Ticket, TicketFilterValue } from "../schema";
import {
  countTickets,
  createTicketInList,
  filterTickets,
  toggleTicketAssignment,
  toggleTicketStatus,
} from "../services/ticket-service";

export function useTickets() {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState<TicketFilterValue>("all");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleTickets = useMemo(() => {
    return filterTickets(tickets, filter, search);
  }, [filter, search, tickets]);

  function countFor(value: TicketFilterValue) {
    return countTickets(tickets, value);
  }

  function createTicket(requester: string, subject: string, priority: Ticket["priority"]) {
    setTickets((current) => createTicketInList(current, initialTickets.length, requester, subject, priority));
    setFilter("all");
    setSearch("");
    setIsCreateOpen(false);
    setNotice("Ticket created");
    window.setTimeout(() => setNotice(""), 2600);
  }

  function toggleAssignment(ticketId: string) {
    setTickets((current) => toggleTicketAssignment(current, ticketId));
  }

  function toggleStatus(ticketId: string) {
    setTickets((current) => toggleTicketStatus(current, ticketId));
  }

  return {
    tickets,
    visibleTickets,
    filter,
    setFilter,
    search,
    setSearch,
    isCreateOpen,
    setIsCreateOpen,
    notice,
    countFor,
    createTicket,
    toggleAssignment,
    toggleStatus,
  };
}
