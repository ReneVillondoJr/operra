"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { initialConversations } from "../data/conversations";

type InboxUnreadState = {
  unreadCount: number;
  unreadIds: ReadonlySet<string>;
  markRead: (conversationId: string) => void;
};

const initialUnreadIds = initialConversations
  .filter((conversation) => conversation.unread)
  .map((conversation) => conversation.id);

const InboxUnreadContext = createContext<InboxUnreadState | null>(null);

export default function InboxUnreadProvider({ children }: { children: ReactNode }) {
  const [unreadIds, setUnreadIds] = useState<ReadonlySet<string>>(() => new Set(initialUnreadIds));

  const markRead = useCallback((conversationId: string) => {
    setUnreadIds((current) => {
      if (!current.has(conversationId)) return current;
      const next = new Set(current);
      next.delete(conversationId);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ unreadCount: unreadIds.size, unreadIds, markRead }),
    [unreadIds, markRead],
  );

  return <InboxUnreadContext.Provider value={value}>{children}</InboxUnreadContext.Provider>;
}

export function useInboxUnreadState() {
  const state = useContext(InboxUnreadContext);
  if (!state) {
    throw new Error("useInboxUnreadState must be used inside InboxUnreadProvider.");
  }
  return state;
}
