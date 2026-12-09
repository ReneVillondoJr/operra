"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Bell,
  BriefcaseBusiness,
  Building2,
  Bot,
  ChartNoAxesCombined,
  ChevronDown,
  Check,
  CreditCard,
  Ellipsis,
  FileText,
  Files,
  Inbox,
  PlugZap,
  ReceiptText,
  ScrollText,
  Settings2,
  Sparkles,
  Workflow,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useNotificationState } from "@/modules/notifications/components/notification-state-provider";
import { useInboxUnreadState } from "@/modules/inbox/components/inbox-unread-provider";

const navigation = [
  { label: "Overview", href: "/", icon: ChartNoAxesCombined, active: true },
  { label: "Inbox", href: "inbox", icon: Inbox },
  { label: "Tickets", href: "tickets", icon: ScrollText },
  { label: "Customers", href: "customers", icon: UsersRound },
  { label: "Members", href: "members", icon: UserRound },
  { label: "Projects", href: "projects", icon: BriefcaseBusiness },
];

const tools = [
  { label: "Knowledge base", href: "knowledge-base", icon: BookOpen },
  { label: "AI assistant", href: "ai-assistant", icon: Bot },
  { label: "Automations", href: "automations", icon: Workflow, isNew: true },
  { label: "Reports", href: "reports", icon: FileText },
  { label: "Files", href: "files", icon: Files },
  { label: "Integrations", href: "integrations", icon: PlugZap },
];

const administration = [
  { label: "Organizations", href: "/organizations", icon: Building2 },
  { label: "Platform", href: "/platform", icon: Building2 },
  { label: "Billing", href: "/billing", icon: CreditCard },
  { label: "Subscriptions", href: "/subscriptions", icon: ReceiptText },
  { label: "Audit logs", href: "/audit-logs", icon: ScrollText },
  { label: "Notifications", href: "/notifications", icon: Bell },
];

const workspaces = ["Northstar Studio", "Meridian Labs", "Atlas & Co."];

function workspaceSlug(name: string) {
  return name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function NavLink({ label, href, icon: Icon, active = false, count, countHref, unreadCount, isNew = false }: {
  label: string;
  href: string;
  icon: typeof Inbox;
  active?: boolean;
  count?: string;
  countHref?: string;
  unreadCount?: number;
  isNew?: boolean;
}) {
  return (
    <div className={`group flex h-10 items-center gap-2 rounded-lg px-1.5 text-xs font-medium transition-colors ${active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1 text-xs font-medium max-lg:justify-center max-lg:px-0"
        title={label}
      >
        <span className="relative shrink-0">
          <Icon className={`size-[17px] ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
          {!!unreadCount && <span aria-hidden="true" className="absolute -right-1 -top-0.5 size-1.5 rounded-full bg-rose-500 lg:hidden" />}
        </span>
        <span className="max-lg:hidden">{label}</span>
      </Link>
      {count && countHref && <Link href={countHref} aria-label={`Show ${count} unread conversations`} title="Show unread conversations" className="ml-auto grid h-5 min-w-5 place-items-center rounded-md bg-[#e5e0ff] px-1.5 text-[10px] text-[#5e4dcc] transition-colors hover:bg-[#dcd5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 max-lg:hidden">{count}</Link>}
      {count && !countHref && <Badge className="ml-auto h-5 rounded-md bg-[#e5e0ff] px-1.5 text-[10px] text-[#5e4dcc] max-lg:hidden">{count}</Badge>}
      {!!unreadCount && <Badge aria-label={`${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`} className="ml-auto h-5 min-w-5 rounded-md bg-rose-100 px-1.5 text-[10px] text-rose-700 max-lg:hidden">{unreadCount}</Badge>}
      {isNew && <span className="ml-auto size-1.5 rounded-full bg-violet-400 max-lg:hidden" />}
    </div>
  );
}

export default function SideNavbar() {
  const [workspace, setWorkspace] = useState("Northstar Studio");
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { unreadCount: unreadNotificationCount } = useNotificationState();
  const { unreadCount: unreadConversationCount } = useInboxUnreadState();
  const routeWorkspaceSlug = pathname.split("/")[2];
  const currentWorkspace = workspaces.find((name) => workspaceSlug(name) === routeWorkspaceSlug) ?? workspace;
  const activePage = pathname === "/"
    ? "Overview"
    : [...navigation, ...tools].find((item) => item.href !== "/" && (
      pathname.endsWith(`/${item.href}`) ||
      (item.label === "Inbox" && pathname.endsWith("/inbox/unread"))
    ))?.label
      ?? administration.find((item) => pathname === item.href)?.label
      ?? (pathname === "/settings" ? "Settings" : "");

  function selectWorkspace(name: string) {
    setWorkspace(name);
    if (pathname.startsWith("/workspace/")) {
      const currentSection = pathname.split("/").at(-1);
      if (currentSection) router.push(`/workspace/${workspaceSlug(name)}/${currentSection}`);
    }
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-14 flex-col border-r bg-card px-1.5 py-4 sm:w-[68px] sm:px-2 lg:w-[252px] lg:px-4 lg:py-6">
      <Link href="/" aria-label="Operra home" className="flex h-9 items-center justify-center gap-2.5 lg:justify-start lg:px-1.5">
        <span className="grid size-7 grid-cols-4 items-center justify-center gap-0.5 -rotate-6" aria-hidden="true">
          <i className="h-3 rounded-full bg-violet-500/70" /><i className="h-5 rounded-full bg-violet-600" /><i className="h-4 rounded-full bg-violet-500" /><i className="h-2 rounded-full bg-violet-400" />
        </span>
        <span className="hidden text-xl font-bold tracking-tight text-[#242735] lg:inline">operra<span className="text-primary">.</span></span>
      </Link>

      <Popover open={workspaceOpen} onOpenChange={setWorkspaceOpen}>
        <PopoverTrigger render={<Button type="button" variant="outline" className="mt-6 flex h-14 w-full items-center justify-start gap-2.5 rounded-xl p-2 text-left font-normal shadow-none hover:bg-muted lg:mt-7" />}>
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">{currentWorkspace.charAt(0)}</span>
          <span className="hidden min-w-0 flex-1 flex-col gap-0.5 lg:flex"><strong className="truncate text-[11px] font-semibold">{currentWorkspace}</strong><small className="text-[10px] text-muted-foreground">Growth plan</small></span>
          <ChevronDown className="ml-auto hidden size-4 text-muted-foreground lg:block" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Switch workspace</p>
          {workspaces.map((name) => <Button key={name} type="button" variant="ghost" className="w-full justify-start text-xs" onClick={() => selectWorkspace(name)}><span className="grid size-6 place-items-center rounded bg-accent text-[10px] font-bold text-accent-foreground">{name.charAt(0)}</span><span className="flex-1 text-left">{name}</span>{currentWorkspace === name && <Check className="size-3.5 text-primary" />}</Button>)}
        </PopoverContent>
      </Popover>

      <nav aria-label="Workspace navigation" className="mt-7 min-h-0 flex-1 overflow-y-auto flex flex-col gap-1">
        <p className="mb-1 hidden px-2.5 text-[9px] font-bold tracking-[.12em] text-muted-foreground/80 lg:block">WORKSPACE</p>
        {navigation.map((item) => {
          const href = item.href === "/"
            ? item.href
            : `/workspace/${workspaceSlug(currentWorkspace)}/${item.href}`;
          return <NavLink
            key={item.label}
            {...item}
            href={href}
            count={item.label === "Inbox" && unreadConversationCount > 0 ? String(unreadConversationCount) : undefined}
            countHref={item.label === "Inbox" && unreadConversationCount > 0 ? `${href}/unread` : undefined}
            active={activePage === item.label}
          />;
        })}
        <p className="mb-1 mt-6 hidden px-2.5 text-[9px] font-bold tracking-[.12em] text-muted-foreground/80 lg:block">TOOLS</p>
        {tools.map((item) => <NavLink key={item.label} {...item} href={`/workspace/${workspaceSlug(currentWorkspace)}/${item.href}`} active={activePage === item.label} />)}
        <p className="mb-1 mt-6 hidden px-2.5 text-[9px] font-bold tracking-[.12em] text-muted-foreground/80 lg:block">ADMINISTRATION</p>
        {administration.map((item) => <NavLink key={item.label} {...item} unreadCount={item.label === "Notifications" ? unreadNotificationCount ?? undefined : undefined} active={activePage === item.label} />)}
      </nav>

      <div className="mt-4 shrink-0">
        <div className="mb-3 hidden rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-3 lg:block">
          <span className="grid size-7 place-items-center rounded-lg bg-violet-100 text-violet-600"><Sparkles className="size-4" /></span>
          <p className="mb-1 mt-2.5 text-[11px] font-semibold">Make more room to grow</p>
          <p className="text-[10px] leading-relaxed text-muted-foreground">Unlock advanced insights and unlimited automations.</p>
          <p className="mt-2.5 text-[10px] font-semibold text-primary">Growth plan active</p>
        </div>
        <NavLink label="Settings" href="/settings" icon={Settings2} active={activePage === "Settings"} />
        <div className="mt-3 flex items-center justify-center gap-2.5 border-t pt-3 lg:justify-start lg:px-1">
          <Popover open={profileOpen} onOpenChange={setProfileOpen}>
            <PopoverTrigger render={<Button type="button" variant="ghost" size="icon" aria-label="Sarah Chen profile" className="size-8 shrink-0 rounded-full bg-violet-100 text-[9px] font-bold text-violet-800 hover:bg-violet-200" />}>SC</PopoverTrigger>
            <PopoverContent align="start" side="top" className="w-64">
              <div className="flex items-center gap-3 px-1"><span className="grid size-9 place-items-center rounded-full bg-violet-100 text-[10px] font-bold text-violet-800">SC</span><span><strong className="block text-xs">Sarah Chen</strong><small className="text-[10px] text-muted-foreground">Workspace admin</small></span></div>
              <div className="my-1 border-t" />
              <p className="px-1 py-1 text-[10px] text-muted-foreground">You’re signed in as the workspace admin.</p>
            </PopoverContent>
          </Popover>
          <Button type="button" variant="ghost" onClick={() => setProfileOpen(true)} aria-label="Open Sarah Chen profile" className="hidden min-w-0 flex-1 flex-col items-start gap-0.5 px-0 text-left hover:bg-transparent lg:flex">
            <strong className="text-[11px] font-semibold">Sarah Chen</strong><small className="text-[10px] text-muted-foreground">Workspace admin</small>
          </Button>
          <Popover open={accountMenuOpen} onOpenChange={setAccountMenuOpen}>
            <PopoverTrigger render={<Button type="button" variant="ghost" size="icon-sm" aria-label="More account actions" className="hidden text-muted-foreground lg:inline-flex" />}>
              <Ellipsis className="size-4" />
            </PopoverTrigger>
            <PopoverContent align="end" side="top" className="w-52">
              <p className="px-1 text-[10px] font-semibold text-slate-700">Account</p>
              <Button type="button" variant="ghost" className="w-full justify-start text-xs" onClick={() => {
                setAccountMenuOpen(false);
                setProfileOpen(true);
              }}>View profile</Button>
              <Button type="button" variant="ghost" className="w-full justify-start text-xs" onClick={() => {
                setAccountMenuOpen(false);
                setWorkspaceOpen(true);
              }}>Switch workspace</Button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </aside>
  );
}
