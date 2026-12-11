export const auditLogCategories = [
  "Authentication",
  "Access",
  "Workspace",
  "Billing",
  "Security",
] as const;

export type AuditLogCategory = (typeof auditLogCategories)[number];
export type AuditLogOutcome = "Success" | "Blocked";

export type AuditLog = {
  id: string;
  actor: string;
  email: string;
  action: string;
  target: string;
  category: AuditLogCategory;
  outcome: AuditLogOutcome;
  ipAddress: string;
  timestamp: string;
  summary: string;
};

export type AuditLogCategoryFilter = "all" | AuditLogCategory;
export type AuditLogOutcomeFilter = "all" | AuditLogOutcome;
