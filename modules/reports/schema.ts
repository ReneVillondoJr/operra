export type ReportCategory = "Conversation" | "Performance" | "Customer" | "Operations";

export type ReportStatus = "Ready" | "Generating" | "Scheduled";

export type Report = {
  name: string;
  description: string;
  category: ReportCategory;
  period: string;
  status: ReportStatus;
  updated: string;
};