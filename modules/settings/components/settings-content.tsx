"use client";

import { useState } from "react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import type { SettingsSection } from "../schema";
import SettingsSidebar from "./settings-sidebar";
import ProfileSettings from "./profile-settings";
import WorkspaceSettings from "./workspace-settings";
import NotificationSettings from "./notification-settings";
import SecuritySettings from "./security-settings";

export default function SettingsContent() {
  const [section, setSection] = useState<SettingsSection>("profile");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Settings" />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">WORKSPACE ADMINISTRATION</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Settings</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">Manage your profile and workspace preferences.</p>
        </section>

        <div className="grid items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
          <SettingsSidebar activeSection={section} onSectionChange={setSection} />
          <div className="min-w-0">
            {section === "profile" && <ProfileSettings onSaved={() => showNotice("Changes saved")} />}
            {section === "workspace" && <WorkspaceSettings onSaved={() => showNotice("Changes saved")} />}
            {section === "notifications" && <NotificationSettings onSaved={() => showNotice("Notification preferences saved")} />}
            {section === "security" && <SecuritySettings onSaved={() => showNotice("Password updated")} />}
          </div>
        </div>
      </div>
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
    </>
  );
}
