"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { initialProfile } from "../data/settings";

export default function ProfileSettings({ onSaved }: { onSaved: () => void }) {
  const [profile, setProfile] = useState(initialProfile);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSaved();
  }

  return (
    <form onSubmit={save}>
      <Card className="app-card gap-0 py-0">
        <div className="app-panel-heading border-b">
          <div><h2 className="text-xs font-semibold text-slate-800">Profile details</h2><p className="mt-1 text-[10px] text-muted-foreground">Update your personal information.</p></div>
        </div>
        <div className="grid gap-5 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-full bg-violet-100 text-sm font-bold text-violet-800">SC</span>
            <div><strong className="block text-xs text-slate-800">{profile.name}</strong><p className="mt-1 text-[10px] text-muted-foreground">{profile.role}</p></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2"><Label htmlFor="profile-name">Full name</Label><Input id="profile-name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></div>
            <div className="grid gap-2"><Label htmlFor="profile-email">Email address</Label><Input id="profile-email" type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></div>
          </div>
        </div>
        <div className="flex justify-end border-t px-5 py-3 sm:px-6"><Button type="submit" size="sm" className="h-8 text-[10px]">Save changes</Button></div>
      </Card>
    </form>
  );
}
