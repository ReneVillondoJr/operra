import type { DashboardTicket } from "@/modules/dashboard/schema";

export type InboxMessage = {
  id: string;
  author: string;
  initials: string;
  content: string;
  time: string;
  fromAgent: boolean;
};

export type InboxConversation = DashboardTicket & {
  preview: string;
  channel: "Email" | "Chat";
  unread: boolean;
  resolved: boolean;
  messages: InboxMessage[];
};

export type InboxFilter = "all" | "unread" | "mine" | "unassigned" | "urgent";
