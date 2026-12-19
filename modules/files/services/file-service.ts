import type { FileFilterValue, FileKind, WorkspaceFile } from "../schema";

export function filterFiles(files: WorkspaceFile[], filter: FileFilterValue, search: string) {
  const query = search.trim().toLowerCase();
  return files.filter((file) => {
    if (file.trashed) return false;
    if (filter === "shared" && !file.shared) return false;
    if (filter === "starred" && !file.starred) return false;
    return [file.name, file.kind, file.owner].some((value) => value.toLowerCase().includes(query));
  });
}

export function countFiles(files: WorkspaceFile[], filter: FileFilterValue) {
  return files.filter((file) => {
    if (file.trashed) return false;
    if (filter === "shared") return file.shared;
    if (filter === "starred") return file.starred;
    return true;
  }).length;
}

export function createUploadedFile(name: string, kind: FileKind): WorkspaceFile {
  return {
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
}

export function toggleFileStar(files: WorkspaceFile[], id: string): WorkspaceFile[] {
  return files.map((file) => file.id === id ? { ...file, starred: !file.starred } : file);
}

export function moveFileToTrash(files: WorkspaceFile[], id: string): WorkspaceFile[] {
  return files.map((file) => file.id === id ? { ...file, trashed: true } : file);
}
