import type { Ticket, TicketFilterValue, TicketPriority } from "../schema";

export function filterTickets(tickets: Ticket[], filter: TicketFilterValue, search: string) {
  const query = search.trim().toLowerCase();
  return tickets.filter((ticket) => {
    const matchesFilter = filter === "all"
      || (filter === "mine" && ticket.assignee === "Sarah Chen")
      || (filter === "unassigned" && !ticket.assignee)
      || (filter === "urgent" && ticket.priority === "Urgent");
    const matchesSearch = !query || [ticket.name, ticket.company, ticket.subject, ticket.id]
      .some((value) => value.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });
}

export function countTickets(tickets: Ticket[], filter: TicketFilterValue) {
  if (filter === "mine") return tickets.filter((ticket) => ticket.assignee === "Sarah Chen").length;
  if (filter === "unassigned") return tickets.filter((ticket) => !ticket.assignee).length;
  if (filter === "urgent") return tickets.filter((ticket) => ticket.priority === "Urgent").length;
  return tickets.length;
}

export function createTicketInList(
  tickets: Ticket[],
  initialCount: number,
  requester: string,
  subject: string,
  priority: TicketPriority,
) {
  const name = requester.trim();
  const ticketSubject = subject.trim();
  if (!name || !ticketSubject) return tickets;

  const ticket: Ticket = {
    initials: name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
    color: "blue",
    name,
    company: "New customer",
    subject: ticketSubject,
    id: `#TK-${2850 + tickets.length - initialCount}`,
    time: "Just now",
    priority,
    status: "Open",
    assignee: null,
  };
  return [ticket, ...tickets];
}

export function toggleTicketAssignment(tickets: Ticket[], ticketId: string): Ticket[] {
  return tickets.map((ticket) => ticket.id === ticketId
    ? { ...ticket, assignee: ticket.assignee === "Sarah Chen" ? null : "Sarah Chen" }
    : ticket);
}

export function toggleTicketStatus(tickets: Ticket[], ticketId: string): Ticket[] {
  return tickets.map((ticket) => ticket.id === ticketId
    ? { ...ticket, status: ticket.status === "Open" ? "In progress" as const : "Open" as const }
    : ticket);
}
