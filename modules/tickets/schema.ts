export type TicketColor = "peach" | "lavender" | "mint" | "blue";
export type TicketPriority = "High" | "Normal" | "Urgent";
export type TicketStatus = "Open" | "In progress";
export type TicketFilterValue = "all" | "mine" | "unassigned" | "urgent";

export type Ticket = {
  initials: string;
  color: TicketColor;
  name: string;
  company: string;
  subject: string;
  id: string;
  time: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignee: string | null;
};