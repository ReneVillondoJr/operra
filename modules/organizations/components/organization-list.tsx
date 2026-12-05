import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Organization } from "../schema";

const statusStyles: Record<Organization["status"], string> = {
  Healthy: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Trial: "border-amber-200 bg-amber-50 text-amber-700",
  "Needs attention": "border-rose-200 bg-rose-50 text-rose-700",
};

export default function OrganizationList({ organizations, search }: { organizations: Organization[]; search: string }) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Organization</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Members</TableHead>
              <TableHead>Conversations</TableHead>
              <TableHead className="pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {organizations.map((organization) => (
              <TableRow key={organization.slug}>
                <TableCell className="pl-5">
                  <span className="font-medium text-slate-800">{organization.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">/{organization.slug}</span>
                </TableCell>
                <TableCell>{organization.plan}</TableCell>
                <TableCell>{organization.members}</TableCell>
                <TableCell>{organization.conversations.toLocaleString()}</TableCell>
                <TableCell className="pr-5">
                  <Badge variant="outline" className={statusStyles[organization.status]}>{organization.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
            {organizations.length === 0 && (
              <TableRow><TableCell colSpan={5} className="h-28 text-center text-muted-foreground">No organizations match “{search}”.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
