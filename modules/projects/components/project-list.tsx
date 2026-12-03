import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Project } from "../schema";

const statusStyles = {
  Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Planning: "border-amber-200 bg-amber-50 text-amber-700",
  Completed: "border-slate-200 bg-slate-100 text-slate-600",
};

export default function ProjectList({ projects, search }: { projects: Project[]; search: string }) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Project</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Customers</TableHead>
              <TableHead className="pr-5">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.name}>
                <TableCell className="max-w-md whitespace-normal pl-5">
                  <span className="font-medium text-slate-800">{project.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{project.description}</span>
                </TableCell>
                <TableCell>{project.owner}</TableCell>
                <TableCell><Badge variant="outline" className={statusStyles[project.status]}>{project.status}</Badge></TableCell>
                <TableCell>{project.customers}</TableCell>
                <TableCell className="pr-5 text-muted-foreground">{project.updated}</TableCell>
              </TableRow>
            ))}
            {projects.length === 0 && (
              <TableRow><TableCell colSpan={5} className="h-28 text-center text-muted-foreground">No projects match “{search}”.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
