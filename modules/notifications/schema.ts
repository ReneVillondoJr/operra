export type NotificationCategory = "Product" | "Security" | "Billing" | "System";
export type NotificationAudience = "Everyone" | "Admins" | "Members";
export type NotificationStatus = "Draft" | "Scheduled" | "Sent";

export type Notification = {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  audience: NotificationAudience;
  status: NotificationStatus;
  createdAt: string;
};
