import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PortalEntryPage() {
  return <div className="mx-auto flex min-h-svh w-full max-w-[520px] flex-col justify-center px-5 py-10">
    <div className="mb-8 flex items-center gap-2.5 self-center">
      <span className="grid size-7 grid-cols-4 items-center justify-center gap-0.5 -rotate-6" aria-hidden="true"><i className="h-3 rounded-full bg-violet-500/70" /><i className="h-5 rounded-full bg-violet-600" /><i className="h-4 rounded-full bg-violet-500" /><i className="h-2 rounded-full bg-violet-400" /></span>
      <span className="text-xl font-bold tracking-tight text-[#242735]">operra<span className="text-primary">.</span></span>
    </div>
    <section className="app-card p-6 sm:p-8">
      <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary"><LifeBuoy className="size-5" /></span>
      <p className="mb-2 mt-5 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">CUSTOMER SUPPORT</p>
      <h1 className="text-xl font-semibold tracking-tight text-slate-800">Your support requests</h1>
      <p className="mt-1.5 text-xs text-muted-foreground">Find your conversations and follow updates from our team.</p>
      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[10px] leading-relaxed text-amber-800">The customer portal is not connected yet. Customer identity, request history, and secure access need to be configured before this portal can be used.</div>
      <form className="mt-5 grid gap-3" aria-label="Customer portal access form">
        <label className="grid gap-1.5 text-[10px] font-medium text-slate-700">Email used for your support request<Input type="email" autoComplete="email" placeholder="you@example.com" disabled /></label>
        <Button type="button" disabled className="w-full text-xs">Continue with email<ArrowRight /></Button>
      </form>
    </section>
    <p className="mt-5 text-center text-[10px] text-muted-foreground">Operra team member? <Link href="/login" className="font-semibold text-primary hover:underline">Sign in to your workspace</Link></p>
  </div>;
}
