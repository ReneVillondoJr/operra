import type { WorkspaceFile } from "../schema";

export const files: WorkspaceFile[] = [
  { id: "file-1", name: "Customer onboarding guide.pdf", kind: "PDF", size: "4.8 MB", owner: "Sarah Chen", updated: "Today, 10:24 AM", shared: true, starred: true, trashed: false },
  { id: "file-2", name: "Q4 support report.docx", kind: "DOC", size: "1.2 MB", owner: "Avery Mitchell", updated: "Yesterday", shared: true, starred: false, trashed: false },
  { id: "file-3", name: "Resolution metrics.xlsx", kind: "SHEET", size: "860 KB", owner: "Jordan Lee", updated: "Oct 18", shared: false, starred: true, trashed: false },
  { id: "file-4", name: "Help center illustrations.zip", kind: "ZIP", size: "18.4 MB", owner: "Sofia Kim", updated: "Oct 16", shared: true, starred: false, trashed: false },
  { id: "file-5", name: "Workspace overview.png", kind: "IMAGE", size: "3.1 MB", owner: "Sarah Chen", updated: "Oct 12", shared: false, starred: false, trashed: false },
];
