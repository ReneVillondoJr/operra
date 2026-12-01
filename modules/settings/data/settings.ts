import type {
  NotificationSetting,
  ProfileSettings,
  SettingsTeamMember,
  WorkspaceSettings,
} from "../schema";

export const initialProfile: ProfileSettings = {
  name: "Sarah Chen",
  email: "sarah@northstar.studio",
  role: "Workspace admin",
};

export const initialWorkspace: WorkspaceSettings = {
  name: "Northstar Studio",
  slug: "northstar-studio",
  timezone: "(GMT-08:00) Pacific Time",
  description: "Customer support for Northstar Studio.",
};

export const initialNotifications: NotificationSetting[] = [
  {
    id: "new-conversation",
    label: "New conversations",
    description: "Notify me when a customer starts a new conversation.",
    enabled: true,
  },
  {
    id: "mentions",
    label: "Mentions",
    description: "Notify me when a teammate mentions me in a reply.",
    enabled: true,
  },
  {
    id: "weekly-summary",
    label: "Weekly summary",
    description: "Receive a weekly overview of team support activity.",
    enabled: false,
  },
];

export const teamMembers: SettingsTeamMember[] = [
  { id: "sarah", initials: "SC", name: "Sarah Chen", email: "sarah@northstar.studio", role: "Owner", status: "Active" },
  { id: "avery", initials: "AM", name: "Avery Mitchell", email: "avery@northstar.studio", role: "Admin", status: "Active" },
  { id: "sofia", initials: "SK", name: "Sofia Kim", email: "sofia@northstar.studio", role: "Agent", status: "Active" },
  { id: "jordan", initials: "JL", name: "Jordan Lee", email: "jordan@northstar.studio", role: "Agent", status: "Invited" },
];
