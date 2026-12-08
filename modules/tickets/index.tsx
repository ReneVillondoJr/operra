"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import CreateTicketDialog from "./components/create-ticket-dialog";
import TicketHeader from "./components/ticket-header";
import TicketList from "./components/ticket-list";
import { useTickets } from "./hooks/use-tickets";

export default function TicketsModule() {
  const {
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
  } = useTickets();

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Tickets" searchPlaceholder="Search tickets..." />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <TicketHeader onCreate={() => setIsCreateOpen(true)} />
        <TicketList
          tickets={visibleTickets}
          filter={filter}
          search={search}
          onFilterChange={setFilter}
          onToggleAssignment={toggleAssignment}
          onToggleStatus={toggleStatus}
          countFor={countFor}
        />
      </div>
      <CreateTicketDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} onCreate={createTicket} />
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
    </>
  );
}