import { Card, CardContent } from "@/components/ui/card";
import type { Report } from "../schema";

export default function ReportMetrics({ reports }: { reports: Report[] }) {
  const readyCount = reports.filter((report) => report.status === "Ready").length;
  const scheduledCount = reports.filter((report) => report.status === "Scheduled").length;

  return (
    <section className="mb-4 grid gap-3 sm:grid-cols-3" aria-label="Report metrics">
      <Card>
        <CardContent className="px-5 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[.08em] text-muted-foreground">Available reports</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-800">{readyCount}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="px-5 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[.08em] text-muted-foreground">Scheduled</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-800">{scheduledCount}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="px-5 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[.08em] text-muted-foreground">Tracked periods</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-800">{reports.length}</p>
        </CardContent>
      </Card>
    </section>
  );
}
