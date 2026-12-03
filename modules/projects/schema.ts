export type ProjectStatus = "Active" | "Planning" | "Completed";

export type Project = {
  name: string;
  description: string;
  owner: string;
  status: ProjectStatus;
  customers: number;
  updated: string;
};
