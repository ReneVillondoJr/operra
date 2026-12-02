import { Card } from "@/components/ui/card";
import type { Member } from "../schema";

export default function MemberMetrics({ members }: { members: Member[] }) {
  const metrics = [
    { label: "Total members", value: members.length, detail: "People in this workspace" },
    { label: "Active", value: members.filter((member) => member.status === "Active").length, detail: "Members with access" },
    { label: "Invited", value: members.filter((member) => member.status === "Invited").length, detail: "Awaiting acceptance" },
  ];

  return (
    <section aria-label="Member totals" className="mb-4 grid gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <Card key={metric.label} className="app-card gap-0 p-4">
          <p className="text-[10px] font-medium text-muted-foreground">{metric.label}</p>
          <p className="mt-2 text-xl font-semibold tracking-tight text-slate-800">{metric.value}</p>
          <p className="mt-1 text-[9px] text-muted-foreground">{metric.detail}</p>
        </Card>
      ))}
    </section>
  );
}
