export type ModulePageDefinition = {
  title: string;
  eyebrow: string;
  description: string;
  area: "workspace" | "admin";
  related: string[];
};

export const modulePages: Record<string, ModulePageDefinition> = {
  tickets: {
    title: "Tickets",
    eyebrow: "CUSTOMER SUPPORT",
    description: "Track requests through clear ownership, priority, and resolution steps.",
    area: "workspace",
    related: ["inbox", "customers", "reports"],
  },
  "knowledge-base": {
    title: "Knowledge base",
    eyebrow: "TEAM TOOLS",
    description: "Build a trusted library of answers for customers and your support team.",
    area: "workspace",
    related: ["ai-assistant", "inbox", "files"],
  },
  "ai-assistant": {
    title: "AI assistant",
    eyebrow: "TEAM TOOLS",
    description: "Help your team draft useful replies from approved support content.",
    area: "workspace",
    related: ["knowledge-base", "inbox", "integrations"],
  },
  automations: {
    title: "Automations",
    eyebrow: "TEAM TOOLS",
    description: "Route conversations and reduce repetitive work with team rules.",
    area: "workspace",
    related: ["inbox", "reports", "integrations"],
  },
  reports: {
    title: "Reports",
    eyebrow: "TEAM TOOLS",
    description: "Understand conversation volume, response times, and team workload.",
    area: "workspace",
    related: ["inbox", "members", "automations"],
  },
  files: {
    title: "Files",
    eyebrow: "TEAM TOOLS",
    description: "Keep shared support documents and customer attachments organized.",
    area: "workspace",
    related: ["knowledge-base", "inbox", "projects"],
  },
  integrations: {
    title: "Integrations",
    eyebrow: "TEAM TOOLS",
    description: "Connect the services your team uses to support customers.",
    area: "workspace",
    related: ["automations", "ai-assistant", "inbox"],
  },
  organizations: {
    title: "Organizations",
    eyebrow: "ADMINISTRATION",
    description: "Review customer organizations and the workspaces they use.",
    area: "admin",
    related: ["platform", "billing", "audit-logs"],
  },
  billing: {
    title: "Billing",
    eyebrow: "ADMINISTRATION",
    description: "Review invoices, payment methods, and account billing status.",
    area: "admin",
    related: ["subscriptions", "organizations", "platform"],
  },
  subscriptions: {
    title: "Subscriptions",
    eyebrow: "ADMINISTRATION",
    description: "Manage plan assignments and subscription lifecycle changes.",
    area: "admin",
    related: ["billing", "organizations", "platform"],
  },
  "audit-logs": {
    title: "Audit logs",
    eyebrow: "ADMINISTRATION",
    description: "Review important account and workspace activity over time.",
    area: "admin",
    related: ["organizations", "platform", "settings"],
  },
  notifications: {
    title: "Notifications",
    eyebrow: "ADMINISTRATION",
    description: "Manage product alerts and delivery preferences for your team.",
    area: "admin",
    related: ["inbox", "members", "settings"],
  },
};

export const moduleLabels: Record<string, string> = {
  inbox: "Inbox",
  members: "Members",
  customers: "Customers",
  projects: "Projects",
  platform: "Platform",
  settings: "Settings",
  ...Object.fromEntries(Object.entries(modulePages).map(([slug, page]) => [slug, page.title])),
};
