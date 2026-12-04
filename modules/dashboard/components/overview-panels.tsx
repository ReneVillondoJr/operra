import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { DashboardActivity } from "../schema";

function Avatar({ initials, color }: { initials: string; color: DashboardActivity["color"] }) {
  const colors = { peach: "bg-orange-100 text-orange-800", lavender: "bg-violet-100 text-violet-800", mint: "bg-emerald-100 text-emerald-800", blue: "bg-blue-100 text-blue-800" };
  return <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-bold ${colors[color]}`}>{initials}</span>;
}

function PanelHeading({ title, description }: { title: string; description: string }) {
  return <div className="app-panel-heading min-h-0 items-start pb-2 pt-4"><div><h2 className="text-xs font-semibold text-slate-800">{title}</h2><p className="mt-1 text-[10px] text-muted-foreground">{description}</p></div></div>;
}

export default function OverviewPanels({ activity }: { activity: DashboardActivity[] }) {
  return <aside className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
    <Card id="feedback" className="app-card gap-0 py-0">
      <PanelHeading title="Team satisfaction" description="Customer feedback this month" />
      <div className="flex items-baseline gap-1 px-4 pt-1"><strong className="text-3xl font-semibold tracking-tight text-slate-800">4.9</strong><span className="text-[10px] text-muted-foreground">/ 5.0</span><span className="ml-auto text-xs tracking-[.15em] text-amber-400">★★★★★</span></div>
      <p className="mb-3 mt-1 flex items-center gap-1 px-4 text-[9px] text-muted-foreground"><Badge variant="secondary" className="h-4 gap-0 rounded bg-emerald-50 px-1 text-[8px] text-emerald-700"><ArrowUpRight className="size-3" />0.3</Badge>up from last month</p>
      <div className="grid gap-2 px-4 pb-3">{[{ stars: 5, amount: 88 }, { stars: 4, amount: 9 }, { stars: 3, amount: 2 }, { stars: 2, amount: 1 }].map((rating) => <div className="grid grid-cols-[24px_1fr_28px] items-center gap-2" key={rating.stars}><span className="text-[9px] text-muted-foreground">{rating.stars} <span className="text-amber-400">★</span></span><span className="h-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-amber-300" style={{ width: `${rating.amount}%` }} /></span><small className="text-right text-[9px] text-muted-foreground">{rating.amount}%</small></div>)}</div>
      <Link href="/workspace/northstar-studio/tickets" className="app-panel-footer">See all feedback <ArrowRight className="size-3.5" /></Link>
    </Card>
    <Card id="activity" className="app-card gap-0 py-0">
      <PanelHeading title="Team activity" description="What your team is up to" />
      <div className="px-4 pb-2">{activity.map((item) => <div className="flex items-start gap-2 py-2" key={item.name}><Avatar initials={item.initials} color={item.color} /><div className="min-w-0 flex-1"><p className="text-[9px] leading-relaxed text-muted-foreground"><strong className="font-semibold text-slate-700">{item.name}</strong> {item.action}</p><span className="mt-0.5 block truncate text-[9px] text-muted-foreground">{item.detail}</span></div><time className="pt-0.5 text-[9px] text-muted-foreground">{item.time}</time></div>)}</div>
      <Link href="/audit-logs" className="app-panel-footer">View activity <ArrowRight className="size-3.5" /></Link>
    </Card>
  </aside>;
}
