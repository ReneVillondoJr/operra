import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Clock3, Inbox, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const barHeights = ["h-2", "h-3", "h-2.5", "h-4", "h-3", "h-5", "h-3.5", "h-4", "h-2", "h-5", "h-3", "h-4", "h-2.5", "h-5", "h-3", "h-4", "h-2", "h-5", "h-3", "h-4", "h-2.5", "h-5", "h-3", "h-6"];

function MetricCard({ title, value, change, previous, icon: Icon, tone, trend, children }: {
  title: string;
  value: ReactNode;
  change: string;
  previous: string;
  icon: typeof Inbox;
  tone: string;
  trend: "down" | "up";
  children: ReactNode;
}) {
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <Card className="app-card relative min-h-36 gap-0 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">{title}</span>
        <span className={`grid size-8 place-items-center rounded-lg ${tone}`}><Icon className="size-4" /></span>
      </div>
      <div className="mt-2 flex items-center gap-2.5"><strong className="text-[27px] font-semibold leading-none tracking-tight text-slate-800">{value}</strong><Badge className="h-5 gap-0.5 rounded-md bg-emerald-50 px-1.5 text-[9px] font-semibold text-emerald-700"><TrendIcon className="size-3" />{change}</Badge></div>
      <p className="mt-1.5 text-[10px] text-muted-foreground">{previous}</p>
      {children}
    </Card>
  );
}

export default function MetricCards() {
  return (
    <section aria-label="Support performance" className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <MetricCard title="Open conversations" value="128" change="8.2%" previous="vs. 140 last week" icon={Inbox} tone="bg-violet-50 text-violet-600" trend="down">
        <div className="absolute inset-x-4 bottom-0 flex h-8 items-end gap-1 opacity-80" aria-hidden="true">{barHeights.map((height, index) => <i key={index} className={`flex-1 rounded-t-sm ${height} ${index === barHeights.length - 1 ? "bg-violet-500" : "bg-violet-100"}`} />)}</div>
      </MetricCard>
      <MetricCard title="Avg. first response" value={<>12<span className="text-base">m</span> 34<span className="text-base">s</span></>} change="14.6%" previous="vs. 14m 22s last week" icon={Clock3} tone="bg-emerald-50 text-emerald-600" trend="down">
        <div className="mt-3"><Progress value={74} className="gap-0 [&_[data-slot=progress-track]]:h-1 [&_[data-slot=progress-indicator]]:bg-violet-500" /><p className="mt-1.5 text-[9px] text-muted-foreground">74% of your 15m goal</p></div>
      </MetricCard>
      <MetricCard title="Customer satisfaction" value={<>98.4<span className="text-base">%</span></>} change="2.1%" previous="vs. 96.3% last month" icon={Sparkles} tone="bg-amber-50 text-amber-600" trend="up">
        <div className="mt-3 flex h-5 items-end gap-1" aria-hidden="true">{barHeights.map((height, index) => <i key={index} className={`flex-1 rounded-t-sm ${height} ${index % 6 === 0 ? "bg-violet-400" : "bg-violet-100"}`} />)}</div>
      </MetricCard>
    </section>
  );
}
