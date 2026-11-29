"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChevronDown,
  Check,
  CircleHelp,
  Ellipsis,
  FileText,
  Inbox,
  Settings2,
  Sparkles,
  UsersRound,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const navigation = [
  { label: "Overview", href: "/", icon: ChartNoAxesCombined, active: true },
  { label: "Inbox", href: "/#inbox", icon: Inbox, count: "12" },
  { label: "Customers", href: "/#customers", icon: UsersRound },
  { label: "Projects", href: "/#projects", icon: BriefcaseBusiness },
];

const tools = [
  { label: "Knowledge base", href: "/#knowledge", icon: BookOpen },
  { label: "Reports", href: "/#reports", icon: FileText },
  { label: "Automations", href: "/#automations", icon: Zap, isNew: true },
];

function NavLink({ label, href, icon: Icon, active = false, count, isNew = false }: {
  label: string;
  href: string;
  icon: typeof Inbox;
  active?: boolean;
  count?: string;
  isNew?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group flex h-10 items-center gap-3 rounded-lg px-2.5 text-xs font-medium transition-colors max-lg:justify-center max-lg:px-0 ${active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
      title={label}
    >
      <Icon className={`size-[17px] shrink-0 ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
      <span className="max-lg:hidden">{label}</span>
      {count && <Badge className="ml-auto h-5 rounded-md bg-[#e5e0ff] px-1.5 text-[10px] text-[#5e4dcc] max-lg:hidden">{count}</Badge>}
      {isNew && <span className="ml-auto size-1.5 rounded-full bg-violet-400 max-lg:hidden" />}
    </Link>
  );
}

export default function SideNavbar() {
  const [workspace, setWorkspace] = useState("Northstar Studio");
  const workspaces = ["Northstar Studio", "Meridian Labs", "Atlas & Co."];

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-14 flex-col border-r bg-card px-1.5 py-4 sm:w-[68px] sm:px-2 lg:w-[252px] lg:px-4 lg:py-6">
      <Link href="/" aria-label="Operra home" className="flex h-9 items-center justify-center gap-2.5 lg:justify-start lg:px-1.5">
        <span className="grid size-7 grid-cols-4 items-center justify-center gap-0.5 -rotate-6" aria-hidden="true">
          <i className="h-3 rounded-full bg-violet-500/70" /><i className="h-5 rounded-full bg-violet-600" /><i className="h-4 rounded-full bg-violet-500" /><i className="h-2 rounded-full bg-violet-400" />
        </span>
        <span className="hidden text-xl font-bold tracking-tight text-[#242735] lg:inline">operra<span className="text-primary">.</span></span>
      </Link>

      <Popover>
        <PopoverTrigger render={<Button type="button" variant="outline" className="mt-6 flex h-14 w-full items-center justify-start gap-2.5 rounded-xl p-2 text-left font-normal shadow-none hover:bg-muted lg:mt-7" />}>
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">{workspace.charAt(0)}</span>
          <span className="hidden min-w-0 flex-1 flex-col gap-0.5 lg:flex"><strong className="truncate text-[11px] font-semibold">{workspace}</strong><small className="text-[10px] text-muted-foreground">Growth plan</small></span>
          <ChevronDown className="ml-auto hidden size-4 text-muted-foreground lg:block" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Switch workspace</p>
          {workspaces.map((name) => <Button key={name} type="button" variant="ghost" className="w-full justify-start text-xs" onClick={() => setWorkspace(name)}><span className="grid size-6 place-items-center rounded bg-accent text-[10px] font-bold text-accent-foreground">{name.charAt(0)}</span><span className="flex-1 text-left">{name}</span>{workspace === name && <Check className="size-3.5 text-primary" />}</Button>)}
        </PopoverContent>
      </Popover>

      <nav aria-label="Workspace navigation" className="mt-7 flex flex-col gap-1">
        <p className="mb-1 hidden px-2.5 text-[9px] font-bold tracking-[.12em] text-muted-foreground/80 lg:block">WORKSPACE</p>
        {navigation.map((item) => <NavLink key={item.label} {...item} />)}
        <p className="mb-1 mt-6 hidden px-2.5 text-[9px] font-bold tracking-[.12em] text-muted-foreground/80 lg:block">TOOLS</p>
        {tools.map((item) => <NavLink key={item.label} {...item} />)}
      </nav>

      <div className="mt-auto">
        <div className="mb-3 hidden rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-3 lg:block">
          <span className="grid size-7 place-items-center rounded-lg bg-violet-100 text-violet-600"><Sparkles className="size-4" /></span>
          <p className="mb-1 mt-2.5 text-[11px] font-semibold">Make more room to grow</p>
          <p className="text-[10px] leading-relaxed text-muted-foreground">Unlock advanced insights and unlimited automations.</p>
          <p className="mt-2.5 text-[10px] font-semibold text-primary">Growth plan active</p>
        </div>
        <NavLink label="Help center" href="/#help" icon={CircleHelp} />
        <NavLink label="Settings" href="/#settings" icon={Settings2} />
        <div className="mt-3 flex items-center justify-center gap-2.5 border-t pt-3 lg:justify-start lg:px-1">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-800">SC</span>
          <span className="hidden min-w-0 flex-1 flex-col gap-0.5 lg:flex"><strong className="text-[11px] font-semibold">Sarah Chen</strong><small className="text-[10px] text-muted-foreground">Workspace admin</small></span>
          <Ellipsis className="hidden size-4 text-muted-foreground lg:block" />
        </div>
      </div>
    </aside>
  );
}
