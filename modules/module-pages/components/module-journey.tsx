import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ModuleJourneyItem = { title: string; href: string; description: string };

export default function ModuleJourney({ items }: { items: ModuleJourneyItem[] }) {
  return <section className="mt-5">
    <div className="mb-3"><h2 className="text-xs font-semibold text-slate-800">Related workflow</h2><p className="mt-1 text-[10px] text-muted-foreground">Move between the parts of Operra that support this work.</p></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => <Link key={item.href} href={item.href} className="app-card group flex items-center justify-between gap-3 p-4 transition-colors hover:border-primary/30 hover:bg-accent/30">
        <span><strong className="block text-[11px] font-semibold text-slate-800">{item.title}</strong><small className="mt-1 block text-[10px] leading-relaxed text-muted-foreground">{item.description}</small></span>
        <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </Link>)}
    </div>
  </section>;
}
