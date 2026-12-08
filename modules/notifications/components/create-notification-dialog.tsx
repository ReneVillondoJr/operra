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
import { Textarea } from "@/components/ui/textarea";
import type {
  Notification,
  NotificationAudience,
  NotificationCategory,
} from "../schema";

export default function CreateNotificationDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (notification: Notification) => void;
}) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<NotificationCategory>("Product");
  const [audience, setAudience] = useState<NotificationAudience>("Everyone");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedMessage = message.trim();

    if (!trimmedTitle || !trimmedMessage) {
      setError("Enter a title and message.");
      return;
    }

    onCreate({
      id: `notification-${Date.now()}`,
      title: trimmedTitle,
      message: trimmedMessage,
      category,
      audience,
      status: "Draft",
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setTitle("");
    setMessage("");
    setCategory("Product");
    setAudience("Everyone");
    setError("");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setError("");
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create notification</DialogTitle>
          <DialogDescription>
            Draft an update for a selected audience. You can review it before delivery.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="notification-title">Title</Label>
            <Input
              id="notification-title"
              autoFocus
              required
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. New workspace features"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notification-message">Message</Label>
            <Textarea
              id="notification-message"
              required
              maxLength={1000}
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write the notification message..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="notification-category">Category</Label>
              <select
                id="notification-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as NotificationCategory)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Product">Product</option>
                <option value="Security">Security</option>
                <option value="Billing">Billing</option>
                <option value="System">System</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="notification-audience">Audience</Label>
              <select
                id="notification-audience"
                value={audience}
                onChange={(event) => setAudience(event.target.value as NotificationAudience)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Everyone">Everyone</option>
                <option value="Admins">Admins</option>
                <option value="Members">Members</option>
              </select>
            </div>
          </div>
          {error && <p role="alert" className="text-[10px] text-destructive">{error}</p>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save draft</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
