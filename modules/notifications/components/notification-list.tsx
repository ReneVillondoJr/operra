import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Notification, NotificationStatus } from "../schema";

const statusStyles: Record<NotificationStatus, string> = {
  Draft: "border-slate-200 bg-slate-50 text-slate-600",
  Scheduled: "border-amber-200 bg-amber-50 text-amber-700",
  Sent: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

function formatCreatedAt(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function NotificationList({
  notifications,
  search,
}: {
  notifications: Notification[];
  search: string;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Notification</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Audience</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {notifications.map((notification) => (
              <TableRow key={notification.id}>
                <TableCell className="max-w-[420px] pl-5">
                  <span className="block truncate font-medium text-slate-800">{notification.title}</span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">
                    {notification.message}
                  </span>
                </TableCell>
                <TableCell>{notification.category}</TableCell>
                <TableCell>{notification.audience}</TableCell>
                <TableCell>{formatCreatedAt(notification.createdAt)}</TableCell>
                <TableCell className="pr-5">
                  <Badge variant="outline" className={statusStyles[notification.status]}>
                    {notification.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {notifications.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-muted-foreground">
                  No notifications match &quot;{search}&quot;.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
