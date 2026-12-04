export type PlatformWorkspace = {
  name: string;
  slug: string;
  plan: "Scale" | "Growth" | "Starter";
  members: number;
  conversations: number;
  status: "Healthy" | "Trial" | "Needs attention";
  initials: string;
  color: string;
};

export const initialWorkspaces: PlatformWorkspace[] = [
  { name: "Northstar Studio", slug: "northstar-studio", plan: "Growth", members: 18, conversations: 1248, status: "Healthy", initials: "NS", color: "bg-violet-100 text-violet-700" },
  { name: "Meridian Labs", slug: "meridian-labs", plan: "Scale", members: 32, conversations: 986, status: "Healthy", initials: "ML", color: "bg-sky-100 text-sky-700" },
  { name: "Atlas & Co.", slug: "atlas-and-co", plan: "Starter", members: 6, conversations: 312, status: "Trial", initials: "AC", color: "bg-amber-100 text-amber-700" },
  { name: "Juniper Health", slug: "juniper-health", plan: "Growth", members: 14, conversations: 754, status: "Needs attention", initials: "JH", color: "bg-rose-100 text-rose-700" },
];
