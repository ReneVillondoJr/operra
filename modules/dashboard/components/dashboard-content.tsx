"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Plus } from "lucide-react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import MetricCards from "./metric-cards";
import ConversationTable from "./conversation-table";
import OverviewPanels from "./overview-panels";
import WeeklyInsight from "./weekly-insight";
import { activity, initialTickets, type DashboardTicket, type TicketFilter } from "../schema";

export default function DashboardContent() {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState<TicketFilter>("all");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [requester, setRequester] = useState("");
  const [notice, setNotice] = useState("");

  const visibleTickets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tickets.filter((ticket) => {
      const matchesFilter = filter === "all" ||
        (filter === "mine" && ticket.assignee === "Sarah Chen") ||
        (filter === "unassigned" && !ticket.assignee) ||
        (filter === "urgent" && ticket.priority === "Urgent");
      const matchesSearch = !query || [ticket.name, ticket.company, ticket.subject, ticket.id]
        .some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }, [filter, search, tickets]);

  function createConversation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextTicket: DashboardTicket = {
      initials: requester.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
      color: "blue",
      name: requester.trim(),
      company: "New customer",
      subject: subject.trim(),
      id: `#TK-${2850 + tickets.length - initialTickets.length}`,
      time: "Just now",
      priority: "Normal",
      status: "Open",
      assignee: null,
    };
    setTickets((current) => [nextTicket, ...current]);
    setFilter("all");
    setSearch("");
    setSubject("");
    setRequester("");
    setIsCreateOpen(false);
    setNotice("Conversation created");
    window.setTimeout(() => setNotice(""), 2600);
  }

  function toggleAssignment(ticketId: string) {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId
      ? { ...ticket, assignee: ticket.assignee === "Sarah Chen" ? null : "Sarah Chen" }
      : ticket));
  }

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex items-end justify-between gap-3">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[.1em] text-muted-foreground"><span className="size-1.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" /> MONDAY, OCTOBER 21, 2024</p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Good morning, Sarah <span className="text-amber-500">✳</span></h1>
            <p className="mt-1.5 text-xs text-muted-foreground">Here’s what’s happening with your team today.</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="shrink-0 bg-primary text-xs"><Plus />Create new</Button>
        </section>
        <MetricCards />
        <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.82fr)_minmax(265px,.92fr)]">
          <ConversationTable tickets={visibleTickets} filter={filter} onFilterChange={setFilter} onToggleAssignment={toggleAssignment} />
          <OverviewPanels activity={activity} />
        </section>
        <WeeklyInsight />
        <footer className="flex justify-between px-0.5 py-5 text-[9px] text-muted-foreground"><span>Made for better conversations <span className="text-rose-400">♥</span></span><span>Operra <span className="px-1 text-border">·</span> Help &amp; support</span></footer>
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Create a conversation</DialogTitle><DialogDescription>Add a customer request to your inbox.</DialogDescription></DialogHeader>
          <form onSubmit={createConversation} className="grid gap-4">
            <div className="grid gap-2"><Label htmlFor="requester-name">Requester name</Label><Input id="requester-name" autoFocus required value={requester} onChange={(event) => setRequester(event.target.value)} placeholder="e.g. Taylor Smith" /></div>
            <div className="grid gap-2"><Label htmlFor="conversation-subject">What do they need help with?</Label><Input id="conversation-subject" required value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Add a short subject" /></div>
            <DialogFooter><Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button><Button type="submit">Create conversation</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
    </>
  );
}
