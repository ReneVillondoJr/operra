export type SettingsSection = "profile" | "workspace" | "notifications" | "security";

export type ProfileSettings = {
  name: string;
  email: string;
  role: string;
};

export type WorkspaceSettings = {
  name: string;
  slug: string;
  timezone: string;
  description: string;
};

export type NotificationSetting = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export type SettingsTeamMember = {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Agent";
  status: "Active" | "Invited";
};