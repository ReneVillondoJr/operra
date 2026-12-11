import { Activity, CircleAlert, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { AuditLog } from "../schema";

export default function AuditLogMetrics({ logs }: { logs: AuditLog[] }) {
  const metrics = [
    {
      label: "Events shown",
      value: logs.length,
      icon: Activity,
      iconClass: "bg-violet-50 text-violet-700",
    },
    {
      label: "Security events",
      value: logs.filter((log) => log.category === "Security").length,
      icon: ShieldCheck,
      iconClass: "bg-blue-50 text-blue-700",
    },
    {
      label: "Blocked activity",
      value: logs.filter((log) => log.outcome === "Blocked").length,
      icon: CircleAlert,
      iconClass: "bg-rose-50 text-rose-700",
    },
  ];

  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-3">
      {metrics.map(({ label, value, icon: Icon, iconClass }) => (
        <Card key={label} className="gap-0 py-0">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-[10px] text-muted-foreground">{label}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-slate-800">{value}</p>
            </div>
            <span className={`grid size-9 place-items-center rounded-lg ${iconClass}`}>
              <Icon className="size-4" />
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
