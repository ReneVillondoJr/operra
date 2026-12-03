import type { Project } from "../schema";

export const projects: Project[] = [
  { name: "Customer onboarding", description: "Improve the first week customer experience", owner: "Sarah Chen", status: "Active", customers: 18, updated: "Today" },
  { name: "Help center refresh", description: "Update support articles and guides", owner: "Avery Mitchell", status: "Active", customers: 12, updated: "Yesterday" },
  { name: "Billing migration", description: "Move accounts to the new billing flow", owner: "Jordan Lee", status: "Planning", customers: 8, updated: "Oct 18" },
  { name: "Q3 feedback review", description: "Summarize customer feedback and follow ups", owner: "Sofia Kim", status: "Completed", customers: 24, updated: "Oct 14" },
];
