"use client";

import { useMemo, useState } from "react";
import { files as initialFiles } from "../data/files";
import type { FileFilterValue, FileKind, WorkspaceFile } from "../schema";

export function useFiles() {
  const [files, setFiles] = useState(initialFiles);
  const [filter, setFilter] = useState<FileFilterValue>("all");
  const [search, setSearch] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleFiles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return files.filter((file) => {
      if (file.trashed) return false;
      if (filter === "shared" && !file.shared) return false;
      if (filter === "starred" && !file.starred) return false;
      return [file.name, file.kind, file.owner].some((value) => value.toLowerCase().includes(query));
    });
  }, [files, filter, search]);

  function countFor(value: FileFilterValue) {
    return files.filter((file) => {
      if (file.trashed) return false;
      if (value === "shared") return file.shared;
      if (value === "starred") return file.starred;
      return true;
    }).length;
  }

  function uploadFile(name: string, kind: FileKind) {
    const uploaded: WorkspaceFile = {
      id: `file-${Date.now()}`,
      name,
      kind,
      size: "Ready",
      owner: "Sarah Chen",
      updated: "Just now",
      shared: false,
      starred: false,
      trashed: false,
    };
    setFiles((current) => [uploaded, ...current]);
    setFilter("all");
    setSearch("");
    setIsUploadOpen(false);
    setNotice("File uploaded");
    window.setTimeout(() => setNotice(""), 2600);
  }

  function toggleStar(id: string) {
    setFiles((current) => current.map((file) => file.id === id ? { ...file, starred: !file.starred } : file));
  }

  function moveToTrash(id: string) {
    setFiles((current) => current.map((file) => file.id === id ? { ...file, trashed: true } : file));
    setNotice("File moved to trash");
    window.setTimeout(() => setNotice(""), 2600);
  }

  return { visibleFiles, filter, setFilter, search, setSearch, isUploadOpen, setIsUploadOpen, notice, countFor, uploadFile, toggleStar, moveToTrash };
}
