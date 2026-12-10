export type AutomationStatus = "Active" | "Paused";

export type AutomationTrigger =
  | "Conversation created"
  | "Conversation assigned"
  | "Ticket status changed"
  | "Customer reply received";

export type AutomationCondition = "All conditions" | "Any condition";

export type AutomationAction =
  | "Assign to team"
  | "Set priority"
  | "Add internal note"
  | "Send an automated reply";

export type Automation = {
  id: string;
  name: string;
  description: string;
  trigger: AutomationTrigger;
  condition: AutomationCondition;
  conditionValue: string;
  action: AutomationAction;
  actionValue: string;
  status: AutomationStatus;
  runs: number;
  createdAt: string;
};