import Link from "next/link";
import { ArrowRight, GitBranch, ListFilter, Zap } from "lucide-react";

export default function AutomationEntryCard({ organizationSlug }: { organizationSlug?: string }) {
  const createHref = `/workspace/${organizationSlug ?? "northstar-studio"}/automations/create`;

  return (
    <section className="app-card overflow-hidden">
      <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <GitBranch className="size-5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.1em] text-primary">Guided setup</p>
              <h2 className="mt-0.5 text-sm font-semibold text-slate-800">Create a support automation</h2>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-[11px] leading-relaxed text-muted-foreground">
            Choose a trigger, add matching conditions, and decide what happens when the rule is met.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Feature icon={<Zap className="size-3.5" />} label="Define a trigger" />
            <Feature icon={<ListFilter className="size-3.5" />} label="Set conditions" />
            <Feature icon={<GitBranch className="size-3.5" />} label="Choose an action" />
          </div>
        </div>
        <Link
          href={createHref}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Create automation
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10px] font-medium text-slate-600">
      <span className="text-primary">{icon}</span>
      {label}
    </span>
  );
}
