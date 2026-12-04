import { CircleDashed, Compass } from "lucide-react";

export default function ModuleStatusCard({ title }: { title: string }) {
  return <section className="app-card p-5 sm:p-7">
    <div className="flex items-start gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700"><CircleDashed className="size-5" /></span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[.1em] text-amber-700">Workflow not connected</p>
        <h2 className="mt-1 text-sm font-semibold text-slate-800">{title} is mapped in the workspace</h2>
        <p className="mt-1.5 max-w-2xl text-[11px] leading-relaxed text-muted-foreground">This module currently has no working feature screen or connected data. The links below show how it fits with the existing Operra workflow.</p>
      </div>
    </div>
    <div className="mt-5 flex items-start gap-2 rounded-lg border border-dashed bg-slate-50/70 p-3.5 text-[10px] leading-relaxed text-muted-foreground"><Compass className="mt-0.5 size-4 shrink-0 text-primary" /><p>Suggested next step: build this module around its role in customer support, then connect its actions to workspace permissions and shared data.</p></div>
  </section>;
}
