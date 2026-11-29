export type DashboardTicket = {
  initials: string;
  color: "peach" | "lavender" | "mint" | "blue";
  name: string;
  company: string;
  subject: string;
  id: string;
  time: string;
  priority: "High" | "Normal" | "Urgent";
  status: "Open" | "In progress";
  assignee: string | null;
};

export type TicketFilter = "all" | "mine" | "unassigned" | "urgent";

export type DashboardActivity = {
  initials: string;
  color: "peach" | "lavender" | "mint" | "blue";
  name: string;
  action: string;
  detail: string;
  time: string;
};

export const initialTickets: DashboardTicket[] = [
  { initials: "JL", color: "peach", name: "Jamie Lee", company: "Northstar Studio", subject: "Unable to update my billing details", id: "#TK-2849", time: "4 min ago", priority: "High", status: "Open", assignee: "Sarah Chen" },
  { initials: "AM", color: "lavender", name: "Alex Morgan", company: "Forma Health", subject: "Question about the team plan", id: "#TK-2848", time: "18 min ago", priority: "Normal", status: "In progress", assignee: "Avery Mitchell" },
  { initials: "SK", color: "mint", name: "Sam Kim", company: "Meridian Labs", subject: "Exporting our monthly report", id: "#TK-2847", time: "32 min ago", priority: "Normal", status: "Open", assignee: null },
  { initials: "DP", color: "blue", name: "Drew Parker", company: "Atlas & Co.", subject: "Integration stopped syncing", id: "#TK-2846", time: "1 hr ago", priority: "Urgent", status: "In progress", assignee: null },
];

export const tickets = initialTickets;

export const activity: DashboardActivity[] = [
  { initials: "AM", color: "lavender", name: "Avery Mitchell", action: "resolved a ticket", detail: "Login loop on Safari", time: "8m" },
  { initials: "JL", color: "peach", name: "Jordan Lee", action: "replied to", detail: "Refund request · Northstar", time: "24m" },
  { initials: "SK", color: "mint", name: "Sofia Kim", action: "joined the team", detail: "Customer success", time: "1h" },
];
