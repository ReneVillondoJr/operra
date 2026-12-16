"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Customer } from "../schema";

export default function CreateClientDialog({
  open,
  onOpenChange,
  customers,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customers: Customer[];
  onCreate: (customer: Customer) => void;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedCompany || !trimmedEmail) {
      setError("Enter a name, company, and email.");
      return;
    }
    if (customers.some((customer) => customer.email.toLowerCase() === trimmedEmail)) {
      setError("A customer with this email already exists.");
      return;
    }

    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

    onCreate({
      id: `customer-${Date.now()}`,
      initials,
      name: trimmedName,
      company: trimmedCompany,
      email: trimmedEmail,
      conversations: 0,
      lastActive: "Just now",
    });
    setName("");
    setCompany("");
    setEmail("");
    setError("");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setError("");
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create customer</DialogTitle>
          <DialogDescription>Add a customer to the workspace directory.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="customer-name">Customer name</Label>
            <Input
              id="customer-name"
              autoFocus
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Taylor Smith"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="customer-company">Company</Label>
            <Input
              id="customer-company"
              required
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="e.g. Northstar Studio"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="customer-email">Email</Label>
            <Input
              id="customer-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="taylor@example.com"
            />
          </div>
          {error && <p role="alert" className="text-[10px] text-destructive">{error}</p>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create customer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
