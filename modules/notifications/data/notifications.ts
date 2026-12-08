import type { Notification } from "../schema";

export const initialNotifications: Notification[] = [
  {
    id: "notification-maintenance-window",
    title: "Scheduled maintenance window",
    message: "The platform will be unavailable for routine maintenance on December 18 from 02:00 to 03:00 UTC.",
    category: "System",
    audience: "Everyone",
    status: "Sent",
    createdAt: "2026-12-03",
  },
  {
    id: "notification-security-review",
    title: "Review your security settings",
    message: "Keep your workspace protected by reviewing member access and enabling two-factor authentication.",
    category: "Security",
    audience: "Admins",
    status: "Scheduled",
    createdAt: "2026-12-05",
  },
  {
    id: "notification-product-updates",
    title: "New inbox improvements",
    message: "Conversation filters and assignment shortcuts are now available to your team.",
    category: "Product",
    audience: "Members",
    status: "Draft",
    createdAt: "2026-12-06",
  },
];
