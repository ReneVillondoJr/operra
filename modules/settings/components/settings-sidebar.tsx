"use client";

import { Bell, Building2, ChevronRight, LockKeyhole, UserRound } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { SettingsSection } from "../schema";

const sections: { id: SettingsSection; label: string; description: string; icon: typeof UserRound }[] = [
  { id: "profile", label: "My profile", description: "Personal details", icon: UserRound },
  { id: "workspace", label: "Workspace", description: "General preferences", icon: Building2 },
  { id: "notifications", label: "Notifications", description: "Email and alerts", icon: Bell },
  { id: "security", label: "Security", description: "Password and sessions", icon: LockKeyhole },
];

export default function SettingsSidebar({
  activeSection,
  onSectionChange,
}: {
  activeSection: SettingsSection;
  onSectionChange: (section: SettingsSection) => void;
}) {
  return (
    <Card className="app-card gap-1 py-2">
      {sections.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.id;
        return (
          <button
            type="button"
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors ${active ? "bg-violet-50 text-violet-700" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"}`}
          >
            <span className={`grid size-8 place-items-center rounded-lg ${active ? "bg-white text-violet-600 shadow-sm" : "bg-slate-50"}`}><Icon className="size-4" /></span>
            <span className="min-w-0 flex-1"><strong className="block text-[11px] text-slate-800">{item.label}</strong><small className="mt-0.5 block text-[9px] text-muted-foreground">{item.description}</small></span>
            <ChevronRight className="size-3.5" />
          </button>
        );
      })}
    </Card>
  );
}
