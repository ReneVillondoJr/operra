"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Member, MemberRole } from "../schema";

export default function InviteMemberDialog({ open, onOpenChange, members, onInvite }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  members: Member[];
  onInvite: (member: Member) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<MemberRole>("Agent");
  const [error, setError] = useState("");

  function inviteMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (members.some((member) => member.email.toLowerCase() === normalizedEmail)) {
      setError("This email is already a member or has an invitation.");
      return;
    }

    const memberName = name.trim();
    onInvite({
      id: normalizedEmail,
      initials: memberName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
      name: memberName,
      email: normalizedEmail,
      role,
      status: "Invited",
    });
    setName("");
    setEmail("");
    setRole("Agent");
    setError("");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setError("");
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Invite a member</DialogTitle><DialogDescription>Send an invitation to join this workspace.</DialogDescription></DialogHeader>
        <form onSubmit={inviteMember} className="grid gap-4">
          <div className="grid gap-2"><Label htmlFor="member-name">Full name</Label><Input id="member-name" autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Taylor Smith" /></div>
          <div className="grid gap-2"><Label htmlFor="member-email">Email address</Label><Input id="member-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" /></div>
          <div className="grid gap-2"><Label htmlFor="member-role">Role</Label><select id="member-role" value={role} onChange={(event) => setRole(event.target.value as MemberRole)} className="h-8 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="Agent">Agent</option><option value="Admin">Admin</option></select></div>
          {error && <p role="alert" className="text-[10px] text-destructive">{error}</p>}
          <DialogFooter><Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button><Button type="submit">Send invitation</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
