import Link from "next/link";
import { ArrowRight, Bot, BookOpenCheck, MessageCircleMore, ShieldCheck } from "lucide-react";

export default function AssistantEntryCard({ organizationSlug }: { organizationSlug?: string }) {
  const createHref = `/workspace/${organizationSlug ?? "northstar-studio"}/ai-assistant/create`;

  return (
    <section className="app-card overflow-hidden">
      <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Bot className="size-5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.1em] text-primary">Guided setup</p>
              <h2 className="mt-0.5 text-sm font-semibold text-slate-800">Create your support assistant</h2>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-[11px] leading-relaxed text-muted-foreground">
            Set its role, trusted answer sources, response behavior, and when it should bring in your team.
            Review everything before saving.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Feature icon={<BookOpenCheck className="size-3.5" />} label="Approved knowledge" />
            <Feature icon={<MessageCircleMore className="size-3.5" />} label="On-brand answers" />
            <Feature icon={<ShieldCheck className="size-3.5" />} label="Human handoff rules" />
          </div>
        </div>
        <Link
          href={createHref}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Create assistant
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
