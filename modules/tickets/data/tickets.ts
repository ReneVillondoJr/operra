import { initialTickets } from "@/modules/dashboard/schema";
import type { Ticket } from "../schema";

export const tickets: Ticket[] = initialTickets.map((ticket) => ({
  ...ticket,
  color: ticket.color,
  priority: ticket.priority,
  status: ticket.status,
}));
