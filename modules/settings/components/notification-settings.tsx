"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { initialNotifications } from "../data/settings";

export default function NotificationSettings({ onSaved }: { onSaved: () => void }) {
  const [notifications, setNotifications] = useState(initialNotifications);

  return (
    <Card className="app-card gap-0 py-0">
      <div className="app-panel-heading border-b"><div><h2 className="text-xs font-semibold text-slate-800">Notification preferences</h2><p className="mt-1 text-[10px] text-muted-foreground">Choose what you want to be notified about.</p></div></div>
      <div className="divide-y">
        {notifications.map((item) => (
          <div key={item.id} className="flex items-center gap-4 px-5 py-4 sm:px-6">
            <div className="min-w-0 flex-1"><strong className="block text-[11px] text-slate-800">{item.label}</strong><p className="mt-1 text-[10px] text-muted-foreground">{item.description}</p></div>
            <Switch
              checked={item.enabled}
              onCheckedChange={(checked) => setNotifications((current) => current.map((setting) => setting.id === item.id ? { ...setting, enabled: checked } : setting))}
              aria-label={item.label}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-end border-t px-5 py-3 sm:px-6"><Button type="button" size="sm" className="h-8 text-[10px]" onClick={onSaved}>Save preferences</Button></div>
    </Card>
  );
}
