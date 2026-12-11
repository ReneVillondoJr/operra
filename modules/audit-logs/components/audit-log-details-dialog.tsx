import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AuditLog } from "../schema";

function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "long",
  }).format(new Date(timestamp));
}

export default function AuditLogDetailsDialog({
  log,
  onOpenChange,
}: {
  log: AuditLog | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={log !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{log?.action ?? "Audit event"}</DialogTitle>
          <DialogDescription>
            Event details and context for this activity.
          </DialogDescription>
        </DialogHeader>
        {log && (
          <dl className="grid gap-3 rounded-lg border bg-muted/30 p-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Event ID</dt>
              <dd className="mt-1 font-medium">{log.id}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Outcome</dt>
              <dd className="mt-1 font-medium">{log.outcome}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Actor</dt>
              <dd className="mt-1 font-medium">{log.actor}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Actor identifier</dt>
              <dd className="mt-1 break-all font-medium">{log.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Category</dt>
              <dd className="mt-1 font-medium">{log.category}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Target</dt>
              <dd className="mt-1 font-medium">{log.target}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">IP address</dt>
              <dd className="mt-1 font-medium">{log.ipAddress}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Timestamp</dt>
              <dd className="mt-1 font-medium">{formatTimestamp(log.timestamp)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted-foreground">Summary</dt>
              <dd className="mt-1 font-medium">{log.summary}</dd>
            </div>
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}
