"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FileKind } from "../schema";

export default function UploadFileDialog({
  open,
  onOpenChange,
  onUpload,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (name: string, kind: FileKind) => void;
}) {
  const [name, setName] = useState("");
  const [kind, setKind] = useState<FileKind>("DOC");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onUpload(name, kind);
    setName("");
    setKind("DOC");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload file</DialogTitle>
          <DialogDescription>Add a document to the workspace file library.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="file-name">File name</Label>
            <Input id="file-name" autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Customer setup guide.pdf" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="file-kind">File type</Label>
            <select id="file-kind" value={kind} onChange={(event) => setKind(event.target.value as FileKind)} className="h-9 rounded-md border border-input bg-transparent px-3 text-xs shadow-xs outline-none focus-visible:border-ring">
              <option value="PDF">PDF</option>
              <option value="DOC">Document</option>
              <option value="SHEET">Spreadsheet</option>
              <option value="IMAGE">Image</option>
              <option value="ZIP">Archive</option>
            </select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Upload file</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
