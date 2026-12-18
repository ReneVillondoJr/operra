export type FileFilterValue = "all" | "shared" | "starred";
export type FileKind = "PDF" | "DOC" | "SHEET" | "IMAGE" | "ZIP";

export type WorkspaceFile = {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  owner: string;
  updated: string;
  shared: boolean;
  starred: boolean;
  trashed: boolean;
};