import type { Report } from "../schema";

export const reports: Report[] = [
  {
    name: "Conversation overview",
    description: "Volume, channel mix, and resolution trends across the workspace.",
    category: "Conversation",
    period: "Last 30 days",
    status: "Ready",
    updated: "12 minutes ago",
  },
  {
    name: "Team response performance",
    description: "First response and resolution times for each team member.",
    category: "Performance",
    period: "Last 30 days",
    status: "Ready",
    updated: "1 hour ago",
  },
  {
    name: "Customer satisfaction",
    description: "CSAT trends and feedback submitted after resolved conversations.",
    category: "Customer",
    period: "This quarter",
    status: "Scheduled",
    updated: "Tomorrow at 8:00 AM",
  },
  {
    name: "Ticket operations",
    description: "Backlog, priority distribution, ownership, and escalation activity.",
    category: "Operations",
    period: "Last 7 days",
    status: "Generating",
    updated: "In progress",
  },
];
