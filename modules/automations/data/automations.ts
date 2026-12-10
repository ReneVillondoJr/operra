import type { Automation } from "../schema";

export const initialAutomations: Automation[] = [
  {
    id: "automation-vip-routing",
    name: "Route priority customer conversations",
    description: "Send high-priority requests from key customers to the support lead.",
    trigger: "Conversation created",
    condition: "All conditions",
    conditionValue: "Customer priority is High",
    action: "Assign to team",
    actionValue: "Customer success",
    status: "Active",
    runs: 148,
    createdAt: "2026-12-08T09:30:00.000Z",
  },
  {
    id: "automation-status-update",
    name: "Notify on urgent ticket changes",
    description: "Add an internal note when an urgent ticket status changes.",
    trigger: "Ticket status changed",
    condition: "All conditions",
    conditionValue: "Priority is Urgent",
    action: "Add internal note",
    actionValue: "Review the latest status update",
    status: "Paused",
    runs: 32,
    createdAt: "2026-12-05T14:10:00.000Z",
  },
];
