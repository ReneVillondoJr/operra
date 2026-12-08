"use client";

import { Plus } from "lucide-react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Button } from "@/components/ui/button";
import CreateNotificationDialog from "./components/create-notification-dialog";
import NotificationList from "./components/notification-list";
import { useNotifications } from "./hooks/use-notifications";

export default function NotificationsModule() {
  const {
    createNotification,
    isCreateOpen,
    notice,
    search,
    setIsCreateOpen,
    setSearch,
    visibleNotifications,
  } = useNotifications();

  return (
    <div>
      <HeaderNavbar
        search={search}
        onSearchChange={setSearch}
        pageLabel="Notifications"
        searchPlaceholder="Search notifications..."
      />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">
              ADMINISTRATION
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Notifications
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Create and manage product alerts for your team.
            </p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="shrink-0 bg-primary text-xs">
            <Plus />
            Create notification
          </Button>
        </section>

        <NotificationList notifications={visibleNotifications} search={search} />
      </div>

      <CreateNotificationDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={createNotification}
      />
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}