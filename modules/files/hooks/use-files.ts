"use client";

import { useMemo, useState } from "react";
import { files as initialFiles } from "../data/files";
import type { FileFilterValue, FileKind, WorkspaceFile } from "../schema";
import {
  countFiles,
  createUploadedFile,
  filterFiles,
  moveFileToTrash,
  toggleFileStar,
} from "../services/file-service";

export function useFiles() {
  const [files, setFiles] = useState(initialFiles);
  const [filter, setFilter] = useState<FileFilterValue>("all");
  const [search, setSearch] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleFiles = useMemo(() => {
    return filterFiles(files, filter, search);
  }, [files, filter, search]);

  function countFor(value: FileFilterValue) {
    return countFiles(files, value);
  }

  function uploadFile(name: string, kind: FileKind) {
    const uploaded: WorkspaceFile = createUploadedFile(name, kind);
    setFiles((current) => [uploaded, ...current]);
    setFilter("all");
    setSearch("");
    setIsUploadOpen(false);
    setNotice("File uploaded");
    window.setTimeout(() => setNotice(""), 2600);
  }

  function toggleStar(id: string) {
    setFiles((current) => toggleFileStar(current, id));
  }

  function moveToTrash(id: string) {
    setFiles((current) => moveFileToTrash(current, id));
    setNotice("File moved to trash");
    window.setTimeout(() => setNotice(""), 2600);
  }

  return { visibleFiles, filter, setFilter, search, setSearch, isUploadOpen, setIsUploadOpen, notice, countFor, uploadFile, toggleStar, moveToTrash };
}
