"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Ticket } from "../schema";

export default function CreateTicketDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (requester: string, subject: string, priority: Ticket["priority"]) => void;
}) {
  const [requester, setRequester] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState<Ticket["priority"]>("Normal");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onCreate(requester, subject, priority);
    setRequester("");
    setSubject("");
    setPriority("Normal");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create ticket</DialogTitle>
          <DialogDescription>Add a customer request to the support queue.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="ticket-requester">Requester name</Label>
            <Input id="ticket-requester" autoFocus required value={requester} onChange={(event) => setRequester(event.target.value)} placeholder="e.g. Taylor Smith" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="ticket-subject">Subject</Label>
            <Input id="ticket-subject" required value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="What does the customer need?" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="ticket-priority">Priority</Label>
            <select id="ticket-priority" value={priority} onChange={(event) => setPriority(event.target.value as Ticket["priority"])} className="h-9 rounded-md border border-input bg-transparent px-3 text-xs shadow-xs outline-none focus-visible:border-ring">
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Create ticket</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
