export type MemberRole = "Owner" | "Admin" | "Agent";

export type MemberFilter = "all" | "active" | "invited";

export type Member = {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: MemberRole;
  status: "Active" | "Invited";
};