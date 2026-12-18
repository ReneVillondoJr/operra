import { FileArchive, FileImage, FileSpreadsheet, FileText, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { FileFilterValue, WorkspaceFile } from "../schema";

const filters: { value: FileFilterValue; label: string }[] = [
  { value: "all", label: "All files" },
  { value: "shared", label: "Shared" },
  { value: "starred", label: "Starred" },
];

const kindIcon = { PDF: FileText, DOC: FileText, SHEET: FileSpreadsheet, IMAGE: FileImage, ZIP: FileArchive };

export default function FileList({
  files,
  filter,
  search,
  onFilterChange,
  onToggleStar,
  onMoveToTrash,
  countFor,
}: {
  files: WorkspaceFile[];
  filter: FileFilterValue;
  search: string;
  onFilterChange: (filter: FileFilterValue) => void;
  onToggleStar: (id: string) => void;
  onMoveToTrash: (id: string) => void;
  countFor: (filter: FileFilterValue) => number;
}) {
  return (
    <Card className="app-card gap-0 overflow-hidden py-0">
      <div className="app-panel-heading">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-semibold text-slate-800">Workspace library</h2>
            <Badge variant="secondary" className="h-5 rounded-md bg-violet-50 text-[9px] text-violet-700">{files.length} shown</Badge>
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">Shared documents and support resources.</p>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b px-3 py-2">
        {filters.map((item) => (
          <Button key={item.value} type="button" variant={filter === item.value ? "secondary" : "ghost"} size="sm" onClick={() => onFilterChange(item.value)} className={`h-8 shrink-0 gap-1.5 px-2 text-[10px] ${filter === item.value ? "bg-violet-50 text-violet-700 hover:bg-violet-100" : "text-muted-foreground"}`}>
            {item.label}<span className="text-[9px] opacity-70">{countFor(item.value)}</span>
          </Button>
        ))}
      </div>
      <Table className="min-w-[760px]">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-9 pl-5 text-[8px] font-semibold tracking-wider text-muted-foreground">NAME</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">OWNER</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">SIZE</TableHead>
            <TableHead className="text-[8px] font-semibold tracking-wider text-muted-foreground">UPDATED</TableHead>
            <TableHead className="pr-5 text-right text-[8px] font-semibold tracking-wider text-muted-foreground">ACTIONS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file) => {
            const Icon = kindIcon[file.kind];
            return (
              <TableRow key={file.id} className="h-[62px]">
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-600"><Icon className="size-4" /></span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <strong className="max-w-72 truncate text-[10px] font-semibold text-slate-700">{file.name}</strong>
                      <small className="text-[9px] text-muted-foreground">{file.kind}{file.shared ? " · Shared" : ""}</small>
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-[10px] text-slate-700">{file.owner}</TableCell>
                <TableCell className="text-[10px] text-muted-foreground">{file.size}</TableCell>
                <TableCell className="text-[10px] text-muted-foreground">{file.updated}</TableCell>
                <TableCell className="pr-5 text-right">
                  <Button type="button" variant={file.starred ? "secondary" : "ghost"} size="icon-sm" onClick={() => onToggleStar(file.id)} aria-label={file.starred ? `Remove ${file.name} from starred` : `Star ${file.name}`} title={file.starred ? "Remove from starred" : "Add to starred"} className="text-muted-foreground">
                    <Star className={file.starred ? "fill-amber-400 text-amber-500" : ""} />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-sm" onClick={() => onMoveToTrash(file.id)} aria-label={`Move ${file.name} to trash`} title="Move to trash" className="ml-1 text-muted-foreground hover:text-rose-600">
                    <Trash2 />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
          {files.length === 0 && (
            <TableRow><TableCell colSpan={5} className="h-28 text-center text-xs text-muted-foreground">No files match “{search || filter}”.</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
