import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function WeeklyInsight() {
  return <Card id="insights" className="app-card relative mt-4 flex-row items-center gap-4 border-violet-100 bg-gradient-to-r from-violet-50 via-white to-violet-50 px-4 py-4 shadow-none sm:px-5">
    <div className="relative grid size-12 shrink-0 place-items-center rounded-full border border-violet-200 text-violet-600 before:absolute before:inset-1 before:rounded-full before:border before:border-violet-200"><span className="grid size-7 place-items-center rounded-full bg-violet-100"><Sparkles className="size-4" /></span></div>
    <div className="min-w-0 flex-1"><span className="text-[8px] font-bold tracking-[.12em] text-violet-600">YOUR WEEKLY INSIGHT</span><h3 className="mt-1 text-xs font-semibold text-slate-800">You’re resolving tickets 18% faster this week.</h3><p className="mt-1 text-[10px] text-muted-foreground">Great work! Your team’s first response time is at a 30-day best.</p></div>
    <Link href="/workspace/northstar-studio/reports" className="absolute bottom-3 right-4 inline-flex items-center gap-1 text-[9px] font-semibold text-primary sm:static">See your insights <ArrowRight className="size-3.5" /></Link>
    <Check className="absolute right-3 top-3 size-4 text-violet-400" />
  </Card>;
}
