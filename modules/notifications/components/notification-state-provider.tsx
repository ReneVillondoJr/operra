"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const READ_STATE_KEY = "operra-notifications-read";

type NotificationState = {
  unreadCount: number | null;
  storageError: string | null;
  markAllRead: () => void;
};

const NotificationStateContext = createContext<NotificationState | null>(null);

export default function NotificationStateProvider({ children }: { children: ReactNode }) {
  const [unreadCount, setUnreadCount] = useState<number | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    function syncReadState() {
      try {
        setUnreadCount(window.localStorage.getItem(READ_STATE_KEY) === "read" ? 0 : 1);
        setStorageError(null);
      } catch (error) {
        console.error("Could not read notification state.", error);
        setUnreadCount(1);
        setStorageError("Read status could not be loaded from browser storage.");
      }
    }

    function handleStorage(event: StorageEvent) {
      if (event.key === READ_STATE_KEY || event.key === null) syncReadState();
    }

    syncReadState();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function markAllRead() {
    setUnreadCount(0);
    try {
      window.localStorage.setItem(READ_STATE_KEY, "read");
      setStorageError(null);
    } catch (error) {
      console.error("Could not save notification read status.", error);
      setStorageError("Read status could not be saved. It may return after you refresh.");
    }
  }

  const value = useMemo(
    () => ({ unreadCount, storageError, markAllRead }),
    [unreadCount, storageError],
  );

  return <NotificationStateContext.Provider value={value}>{children}</NotificationStateContext.Provider>;
}

export function useNotificationState() {
  const state = useContext(NotificationStateContext);
  if (!state) {
    throw new Error("useNotificationState must be used inside NotificationStateProvider.");
  }
  return state;
}
