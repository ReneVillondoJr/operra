"use client";

import { useMemo, useState } from "react";
import { initialNotifications } from "../data/notifications";
import type { Notification } from "../schema";

export function useNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleNotifications = useMemo(() => {
    const query = search.trim().toLowerCase();
    return notifications.filter((notification) =>
      [
        notification.title,
        notification.message,
        notification.category,
        notification.audience,
        notification.status,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [notifications, search]);

  function createNotification(notification: Notification) {
    setNotifications((current) => [notification, ...current]);
    setIsCreateOpen(false);
    setNotice(`${notification.title} saved as a draft`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return {
    createNotification,
    isCreateOpen,
    notifications,
    notice,
    search,
    setIsCreateOpen,
    setSearch,
    visibleNotifications,
  };
}
