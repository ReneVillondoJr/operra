"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Check, Command, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useNotificationState } from "@/modules/notifications/components/notification-state-provider";

export default function HeaderNavbar({ search = "", onSearchChange = () => {}, pageLabel = "Overview", sectionLabel = "Workspace", searchPlaceholder = "Search conversations...", showSearch = true }: { search?: string; onSearchChange?: (value: string) => void; pageLabel?: string; sectionLabel?: string; searchPlaceholder?: string; showSearch?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const { unreadCount, storageError, markAllRead } = useNotificationState();

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex h-[68px] items-center justify-between border-b bg-white/90 px-4 backdrop-blur-md sm:px-7 lg:px-11">
      <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
        <span>{sectionLabel}</span><span className="text-border">/</span><strong className="font-semibold text-foreground">{pageLabel}</strong>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        {showSearch && <label className="flex h-9 w-9 items-center gap-2 rounded-lg border bg-background px-2 text-muted-foreground sm:w-56 sm:px-2.5">
          <Search className="size-4 shrink-0" />
          <Input ref={inputRef} value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={searchPlaceholder} aria-label={searchPlaceholder.replace(/\.\.\.$/, "")} className="hidden h-auto border-0 bg-transparent p-0 text-xs shadow-none focus-visible:ring-0 sm:block" />
          <kbd className="ml-auto hidden items-center gap-0.5 rounded border bg-muted px-1.5 py-0.5 text-[9px] sm:flex"><Command className="size-2.5" />K</kbd>
        </label>}
        <Popover>
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`} className="relative text-muted-foreground" />}>
            <Bell className="size-4" />{!!unreadCount && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full border border-white bg-rose-400" />}
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <div className="flex items-center justify-between px-1"><strong className="text-xs">Notifications</strong>{!!unreadCount && <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={markAllRead}><Check className="size-3" />Mark all read</Button>}</div>
            {!!unreadCount ? <div className="mt-1 rounded-lg bg-violet-50 p-3"><p className="text-[11px] font-medium">Jamie Lee replied to a conversation</p><p className="mt-1 text-[10px] text-muted-foreground">Billing details · 4 minutes ago</p></div> : <p className="px-1 py-4 text-center text-[11px] text-muted-foreground">You’re all caught up.</p>}
            {storageError && <p role="status" className="mt-2 px-1 text-[10px] text-destructive">{storageError}</p>}
          </PopoverContent>
        </Popover>
        <Popover open={profileOpen} onOpenChange={setProfileOpen}>
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="Sarah Chen profile" className="size-8 rounded-full bg-violet-100 text-[9px] font-bold text-violet-800 hover:bg-violet-200" />}>SC</PopoverTrigger>
          <PopoverContent align="end" className="w-64">
            <div className="flex items-center gap-3 px-1"><span className="grid size-9 place-items-center rounded-full bg-violet-100 text-[10px] font-bold text-violet-800">SC</span><span><strong className="block text-xs">Sarah Chen</strong><small className="text-[10px] text-muted-foreground">Workspace admin</small></span></div>
            <div className="my-1 border-t" />
            <p className="px-1 py-1 text-[10px] text-muted-foreground">You’re signed in as the workspace admin.</p>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
