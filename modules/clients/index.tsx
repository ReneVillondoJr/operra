"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import CreateClientDialog from "./components/create-client-dialog";
import ClientHeader from "./components/client-header";
import ClientList from "./components/client-list";
import { useClients } from "./hooks/use-clients";

export default function ClientsModule() {
  const {
    createCustomer,
    customers,
    isCreateOpen,
    notice,
    search,
    setIsCreateOpen,
    setSearch,
    visibleCustomers,
  } = useClients();

  return (
    <>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Customers"
        searchPlaceholder="Search customers..."
      />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <ClientHeader onCreate={() => setIsCreateOpen(true)} />
        <ClientList customers={visibleCustomers} search={search} />
      </div>
      <CreateClientDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        customers={customers}
        onCreate={createCustomer}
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
