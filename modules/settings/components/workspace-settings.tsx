"use client";

import { useState, type FormEvent } from "react";
import { UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { initialWorkspace, teamMembers } from "../data/settings";

export default function WorkspaceSettings({ onSaved }: { onSaved: () => void }) {
  const [workspace, setWorkspace] = useState(initialWorkspace);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSaved();
  }

  return (
    <div className="grid gap-4">
      <form onSubmit={save}>
        <Card className="app-card gap-0 py-0">
          <div className="app-panel-heading border-b">
            <div><h2 className="text-xs font-semibold text-slate-800">Workspace</h2><p className="mt-1 text-[10px] text-muted-foreground">Configure your shared workspace.</p></div>
            <Badge variant="secondary" className="h-5 rounded-md bg-emerald-50 px-2 text-[8px] text-emerald-700">Growth plan</Badge>
          </div>
          <div className="grid gap-4 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2"><Label htmlFor="workspace-name">Workspace name</Label><Input id="workspace-name" value={workspace.name} onChange={(event) => setWorkspace({ ...workspace, name: event.target.value })} /></div>
              <div className="grid gap-2"><Label htmlFor="workspace-slug">Workspace URL</Label><div className="flex"><span className="flex h-8 items-center rounded-l-md border border-r-0 bg-muted px-2 text-[9px] text-muted-foreground">operra.app/</span><Input id="workspace-slug" value={workspace.slug} onChange={(event) => setWorkspace({ ...workspace, slug: event.target.value })} className="rounded-l-none" /></div></div>
            </div>
            <div className="grid gap-2"><Label htmlFor="workspace-timezone">Timezone</Label><Input id="workspace-timezone" value={workspace.timezone} onChange={(event) => setWorkspace({ ...workspace, timezone: event.target.value })} /></div>
            <div className="grid gap-2"><Label htmlFor="workspace-description">Description</Label><Textarea id="workspace-description" value={workspace.description} onChange={(event) => setWorkspace({ ...workspace, description: event.target.value })} className="min-h-20 text-xs" /></div>
          </div>
          <div className="flex justify-end border-t px-5 py-3 sm:px-6"><Button type="submit" size="sm" className="h-8 text-[10px]">Save changes</Button></div>
        </Card>
      </form>

      <Card className="app-card gap-0 py-0">
        <div className="app-panel-heading border-b">
          <div><h2 className="text-xs font-semibold text-slate-800">Team members</h2><p className="mt-1 text-[10px] text-muted-foreground">{teamMembers.length} people in this workspace</p></div>
          <Button type="button" size="sm" variant="outline" className="h-8 gap-1.5 text-[10px]"><UsersRound className="size-3.5" />Invite member</Button>
        </div>
        <div className="divide-y">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex items-center gap-3 px-4 py-3">
              <span className="grid size-8 place-items-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-800">{member.initials}</span>
              <div className="min-w-0 flex-1"><strong className="block truncate text-[11px] text-slate-800">{member.name}</strong><span className="block truncate text-[9px] text-muted-foreground">{member.email}</span></div>
              <Badge variant="secondary" className="h-5 rounded-md bg-slate-100 px-2 text-[8px] text-slate-600">{member.role}</Badge>
              {member.status === "Invited" && <Badge variant="secondary" className="h-5 rounded-md bg-amber-50 px-2 text-[8px] text-amber-700">Invited</Badge>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
