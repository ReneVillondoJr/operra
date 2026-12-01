"use client";

import type { FormEvent } from "react";
import { KeyRound, Monitor } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SecuritySettings({ onSaved }: { onSaved: () => void }) {
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSaved();
  }

  return (
    <div className="grid gap-4">
      <form onSubmit={save}>
        <Card className="app-card gap-0 py-0">
          <div className="app-panel-heading border-b"><div><h2 className="text-xs font-semibold text-slate-800">Password</h2><p className="mt-1 text-[10px] text-muted-foreground">Use a strong password you don&apos;t use elsewhere.</p></div><KeyRound className="size-4 text-muted-foreground" /></div>
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div className="grid gap-2"><Label htmlFor="current-password">Current password</Label><Input id="current-password" type="password" placeholder="Enter current password" /></div>
            <div className="grid gap-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" placeholder="Enter new password" /></div>
          </div>
          <div className="flex justify-end border-t px-5 py-3 sm:px-6"><Button type="submit" size="sm" className="h-8 text-[10px]">Update password</Button></div>
        </Card>
      </form>
      <Card className="app-card gap-0 py-0">
        <div className="app-panel-heading border-b"><div><h2 className="text-xs font-semibold text-slate-800">Active sessions</h2><p className="mt-1 text-[10px] text-muted-foreground">Devices currently signed in to your account.</p></div></div>
        <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
          <span className="grid size-9 place-items-center rounded-lg bg-slate-100 text-slate-600"><Monitor className="size-4" /></span>
          <div className="min-w-0 flex-1"><strong className="block text-[11px] text-slate-800">Chrome on Windows</strong><span className="mt-1 block text-[9px] text-muted-foreground">Manila, Philippines · Current session</span></div>
          <Badge variant="secondary" className="h-5 rounded-md bg-emerald-50 px-2 text-[8px] text-emerald-700">Active</Badge>
        </div>
      </Card>
    </div>
  );
}
