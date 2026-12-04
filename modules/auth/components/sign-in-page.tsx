import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  return <div className="mx-auto flex min-h-svh w-full max-w-[480px] flex-col justify-center px-5 py-10">
    <div className="mb-8 flex items-center gap-2.5 self-center">
      <span className="grid size-7 grid-cols-4 items-center justify-center gap-0.5 -rotate-6" aria-hidden="true"><i className="h-3 rounded-full bg-violet-500/70" /><i className="h-5 rounded-full bg-violet-600" /><i className="h-4 rounded-full bg-violet-500" /><i className="h-2 rounded-full bg-violet-400" /></span>
      <span className="text-xl font-bold tracking-tight text-[#242735]">operra<span className="text-primary">.</span></span>
    </div>
    <section className="app-card p-6 sm:p-8">
      <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary"><LockKeyhole className="size-5" /></span>
      <p className="mb-2 mt-5 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">TEAM WORKSPACE</p>
      <h1 className="text-xl font-semibold tracking-tight text-slate-800">Sign in to Operra</h1>
      <p className="mt-1.5 text-xs text-muted-foreground">Access your team’s conversations and support tools.</p>
      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[10px] leading-relaxed text-amber-800">Authentication is not connected yet. Team access and account recovery need to be configured before sign-in can be enabled.</div>
      <form className="mt-5 grid gap-3" aria-label="Team sign-in form">
        <label className="grid gap-1.5 text-[10px] font-medium text-slate-700">Work email<Input type="email" autoComplete="email" placeholder="you@company.com" disabled /></label>
        <label className="grid gap-1.5 text-[10px] font-medium text-slate-700">Password<Input type="password" autoComplete="current-password" placeholder="Enter your password" disabled /></label>
        <Button type="button" disabled className="mt-1 w-full text-xs">Sign in<ArrowRight /></Button>
      </form>
    </section>
    <p className="mt-5 text-center text-[10px] text-muted-foreground">Looking for a customer support request? <Link href="/portal" className="font-semibold text-primary hover:underline">Open the customer portal</Link></p>
  </div>;
}
