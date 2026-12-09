"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Check, CircleCheck, Mail, MessageSquareText, Send, UserRoundCheck, UserRoundPlus } from "lucide-react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { initialConversations } from "../data/conversations";
import { useInboxUnreadState } from "./inbox-unread-provider";
import type { InboxConversation, InboxFilter, InboxMessage } from "../schema";

const filters: { value: InboxFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "mine", label: "Mine" },
  { value: "unassigned", label: "Unassigned" },
  { value: "urgent", label: "Urgent" },
];

const avatarColors = {
  peach: "bg-orange-100 text-orange-800",
  lavender: "bg-violet-100 text-violet-800",
  mint: "bg-emerald-100 text-emerald-800",
  blue: "bg-blue-100 text-blue-800",
};

function Avatar({ conversation, size = "size-9" }: { conversation: Pick<InboxConversation, "initials" | "color">; size?: string }) {
  return <span className={`grid ${size} shrink-0 place-items-center rounded-full text-[10px] font-bold ${avatarColors[conversation.color]}`}>{conversation.initials}</span>;
}

function ConversationList({ conversations, allConversations, selectedId, filter, onFilterChange, onSelect }: {
  conversations: InboxConversation[];
  allConversations: InboxConversation[];
  selectedId: string;
  filter: InboxFilter;
  onFilterChange: (filter: InboxFilter) => void;
  onSelect: (id: string) => void;
}) {
  const countFor = (value: InboxFilter) => allConversations.filter((conversation) => {
    if (value === "unread") return conversation.unread;
    if (value === "mine") return conversation.assignee === "Sarah Chen";
    if (value === "unassigned") return !conversation.assignee;
    if (value === "urgent") return conversation.priority === "Urgent";
    return true;
  }).length;

  return (
    <Card className="app-card flex min-h-[430px] flex-col gap-0 overflow-hidden py-0 lg:h-[calc(100svh-120px)]">
      <div className="app-panel-heading min-h-[68px]">
        <div><h2 className="text-xs font-semibold text-slate-800">Conversations</h2><p className="mt-1 text-[10px] text-muted-foreground">{conversations.length} conversations</p></div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-y px-2 py-1.5">
        {filters.map((item) => <Button key={item.value} type="button" variant={filter === item.value ? "secondary" : "ghost"} size="sm" onClick={() => onFilterChange(item.value)} className={`h-7 shrink-0 gap-1 px-2 text-[10px] ${filter === item.value ? "bg-violet-50 text-violet-700 hover:bg-violet-100" : "text-muted-foreground"}`}>
          {item.label}<span className="text-[9px] opacity-70">{countFor(item.value)}</span>
        </Button>)}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {conversations.map((conversation) => <button
          type="button"
          key={conversation.id}
          onClick={() => onSelect(conversation.id)}
          aria-pressed={selectedId === conversation.id}
          className={`flex w-full items-start gap-2.5 border-b px-3 py-3 text-left transition-colors last:border-0 hover:bg-muted/70 ${selectedId === conversation.id ? "bg-violet-50/70" : ""}`}
        >
          <span className="relative"><Avatar conversation={conversation} size="size-8" />{conversation.unread && <i className="absolute -right-0.5 -top-0.5 size-2 rounded-full border border-white bg-violet-500" />}</span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center justify-between gap-2"><strong className="truncate text-[10px] font-semibold text-slate-800">{conversation.name}</strong><time className="shrink-0 text-[9px] text-muted-foreground">{conversation.time}</time></span>
            <span className="mt-1 block truncate text-[10px] font-medium text-slate-700">{conversation.subject}</span>
            <span className="mt-1 block truncate text-[9px] text-muted-foreground">{conversation.preview}</span>
            <span className="mt-2 flex items-center gap-1.5">
              <Badge variant="secondary" className={`h-4 rounded px-1.5 text-[8px] ${conversation.priority === "Urgent" ? "bg-rose-50 text-rose-700" : conversation.priority === "High" ? "bg-orange-50 text-orange-700" : "bg-slate-100 text-slate-600"}`}>{conversation.priority}</Badge>
              <span className="flex items-center gap-1 text-[8px] text-muted-foreground">{conversation.channel === "Email" ? <Mail className="size-3" /> : <MessageSquareText className="size-3" />}{conversation.channel}</span>
              {!conversation.assignee && <span className="ml-auto text-[8px] font-medium text-amber-700">Unassigned</span>}
            </span>
          </span>
        </button>)}
        {conversations.length === 0 && <p className="px-4 py-10 text-center text-[10px] text-muted-foreground">No conversations match. Try another filter or search.</p>}
      </div>
    </Card>
  );
}

function MessageBubble({ message }: { message: InboxMessage }) {
  return (
    <div className={`flex items-end gap-2 ${message.fromAgent ? "justify-end" : "justify-start"}`}>
      {!message.fromAgent && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-[8px] font-bold text-slate-600">{message.initials}</span>}
      <div className={`max-w-[85%] sm:max-w-[75%] ${message.fromAgent ? "items-end" : "items-start"} flex flex-col`}>
        <span className="mb-1 px-1 text-[9px] text-muted-foreground">{message.author} <span className="px-1">·</span>{message.time}</span>
        <p className={`rounded-2xl px-3 py-2.5 text-[11px] leading-relaxed ${message.fromAgent ? "rounded-br-sm bg-violet-600 text-white" : "rounded-bl-sm border bg-white text-slate-700"}`}>{message.content}</p>
      </div>
      {message.fromAgent && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-violet-100 text-[8px] font-bold text-violet-800">{message.initials}</span>}
    </div>
  );
}

function ConversationDetail({ conversation, onToggleAssignment, onToggleResolved, onSendReply }: {
  conversation: InboxConversation;
  onToggleAssignment: (id: string) => void;
  onToggleResolved: (id: string) => void;
  onSendReply: (id: string, content: string) => void;
}) {
  const [reply, setReply] = useState("");

  function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = reply.trim();
    if (!content) return;
    onSendReply(conversation.id, content);
    setReply("");
  }

  return (
    <Card className="app-card flex min-h-[580px] flex-col gap-0 overflow-hidden py-0 lg:h-[calc(100svh-120px)]">
      <div className="flex min-h-[68px] items-center justify-between gap-3 border-b px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar conversation={conversation} />
          <div className="min-w-0"><h2 className="truncate text-xs font-semibold text-slate-800">{conversation.name}</h2><p className="mt-1 truncate text-[9px] text-muted-foreground">{conversation.company} <span className="px-1">·</span>{conversation.id}</p></div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button type="button" variant="ghost" size="icon-sm" aria-label={conversation.assignee ? "Unassign conversation" : "Assign conversation to Sarah Chen"} title={conversation.assignee ? `Assigned to ${conversation.assignee}` : "Assign to Sarah Chen"} onClick={() => onToggleAssignment(conversation.id)} className="text-muted-foreground">{conversation.assignee === "Sarah Chen" ? <UserRoundCheck /> : <UserRoundPlus />}</Button>
          <Button type="button" variant={conversation.resolved ? "outline" : "secondary"} size="sm" onClick={() => onToggleResolved(conversation.id)} className="h-8 gap-1.5 px-2 text-[9px]">{conversation.resolved ? <Check className="size-3.5" /> : <CircleCheck className="size-3.5" />}{conversation.resolved ? "Reopen" : "Resolve"}</Button>
        </div>
      </div>
      <div className="flex items-center gap-2 border-b bg-slate-50/70 px-4 py-2.5">
        <span className={`size-1.5 rounded-full ${conversation.resolved ? "bg-emerald-500" : "bg-indigo-500"}`} />
        <span className="text-[9px] text-muted-foreground">{conversation.resolved ? "Resolved" : conversation.status} <span className="px-1">·</span> {conversation.assignee ? `Assigned to ${conversation.assignee}` : "Unassigned"}</span>
        <Badge variant="secondary" className="ml-auto h-4 rounded bg-white px-1.5 text-[8px] text-slate-600">{conversation.priority} priority</Badge>
      </div>
      <div className="flex min-h-[280px] flex-1 flex-col gap-4 overflow-y-auto bg-[#fbfbfd] px-4 py-5 sm:px-6">
        <div className="self-center rounded-full border bg-white px-3 py-1 text-[8px] text-muted-foreground">Today <span className="px-1">·</span> {conversation.time}</div>
        {conversation.messages.map((message) => <MessageBubble key={message.id} message={message} />)}
      </div>
      <form onSubmit={submitReply} className="border-t bg-white p-3 sm:p-4">
        {conversation.resolved && <p className="mb-2 text-[9px] text-amber-700">This conversation is resolved. Reopen it to continue replying.</p>}
        <label htmlFor="reply-message" className="sr-only">Write a reply</label>
        <Input id="reply-message" value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Write a reply..." disabled={conversation.resolved} className="h-10 border-0 bg-slate-50 text-[11px] shadow-none focus-visible:ring-1" />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[9px] text-muted-foreground">Replying as Sarah Chen</span>
          <Button type="submit" disabled={conversation.resolved || !reply.trim()} size="sm" className="h-8 gap-1.5 px-3 text-[10px]"><Send className="size-3.5" />Send reply</Button>
        </div>
      </form>
    </Card>
  );
}

export default function InboxContent({ initialFilter = "all" }: { initialFilter?: InboxFilter }) {
  const { unreadIds, markRead } = useInboxUnreadState();
  const [conversations, setConversations] = useState(() => initialConversations.map((conversation) => ({
    ...conversation,
    unread: unreadIds.has(conversation.id),
  })));
  const [filter, setFilter] = useState<InboxFilter>(initialFilter);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(initialConversations[0]?.id ?? "");
  const [notice, setNotice] = useState("");

  const visibleConversations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return conversations.filter((conversation) => {
      const matchesFilter = filter === "all" ||
        (filter === "unread" && conversation.unread) ||
        (filter === "mine" && conversation.assignee === "Sarah Chen") ||
        (filter === "unassigned" && !conversation.assignee) ||
        (filter === "urgent" && conversation.priority === "Urgent");
      const matchesSearch = !query || [conversation.name, conversation.company, conversation.subject, conversation.preview, conversation.id]
        .some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }, [conversations, filter, search]);

  const selectedConversation = visibleConversations.find((conversation) => conversation.id === selectedId) ?? visibleConversations[0];

  function updateConversation(id: string, update: (conversation: InboxConversation) => InboxConversation) {
    setConversations((current) => current.map((conversation) => conversation.id === id ? update(conversation) : conversation));
  }

  function sendReply(id: string, content: string) {
    const message: InboxMessage = {
      id: `${id}-${Date.now()}`,
      author: "Sarah Chen",
      initials: "SC",
      content,
      time: "Just now",
      fromAgent: true,
    };
    markRead(id);
    updateConversation(id, (conversation) => ({ ...conversation, messages: [...conversation.messages, message], preview: content, time: "Just now", unread: false }));
    setNotice("Reply sent");
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Inbox" />
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 lg:px-11 lg:py-7">
        <section className="mb-5 flex items-end justify-between gap-3">
          <div><p className="mb-1.5 flex items-center gap-2 text-[9px] font-semibold tracking-[.1em] text-muted-foreground"><span className="size-1.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" /> CUSTOMER SUPPORT</p><h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Inbox</h1><p className="mt-1 text-xs text-muted-foreground">Manage customer conversations and keep every request moving.</p></div>
          <Badge variant="secondary" className="mb-1 h-6 shrink-0 gap-1.5 rounded-md bg-violet-50 px-2 text-[9px] text-violet-700"><span className="size-1.5 rounded-full bg-violet-500" />{conversations.filter((conversation) => !conversation.resolved).length} open</Badge>
        </section>
        <section aria-label="Inbox conversations" className="grid items-start gap-4 lg:grid-cols-[minmax(280px,350px)_minmax(0,1fr)]">
          <ConversationList conversations={visibleConversations} allConversations={conversations} selectedId={selectedConversation?.id ?? ""} filter={filter} onFilterChange={setFilter} onSelect={(id) => {
            setSelectedId(id);
            markRead(id);
            updateConversation(id, (conversation) => ({ ...conversation, unread: false }));
          }} />
          {selectedConversation ? <ConversationDetail
            key={selectedConversation.id}
            conversation={selectedConversation}
            onToggleAssignment={(id) => updateConversation(id, (conversation) => ({ ...conversation, assignee: conversation.assignee === "Sarah Chen" ? null : "Sarah Chen" }))}
            onToggleResolved={(id) => updateConversation(id, (conversation) => ({ ...conversation, resolved: !conversation.resolved }))}
            onSendReply={sendReply}
          /> : <Card className="app-card grid min-h-[430px] place-items-center p-8 text-center"><div><span className="mx-auto grid size-11 place-items-center rounded-xl bg-violet-50 text-violet-600"><MessageSquareText className="size-5" /></span><h2 className="mt-3 text-sm font-semibold text-slate-800">No conversation selected</h2><p className="mt-1 text-[10px] text-muted-foreground">Choose a conversation or change your filters.</p></div></Card>}
        </section>
        <footer className="flex justify-between px-0.5 py-5 text-[9px] text-muted-foreground"><span>Made for better conversations <span className="text-rose-400">♥</span></span><span>Operra <span className="px-1 text-border">·</span> Help &amp; support</span></footer>
      </div>
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
    </>
  );
}
