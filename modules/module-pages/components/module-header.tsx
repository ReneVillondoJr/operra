import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ModuleHeader({ title, eyebrow, description, backHref, backLabel }: {
  title: string;
  eyebrow: string;
  description: string;
  backHref: string;
  backLabel: string;
}) {
  return <section className="mb-6">
    <Link href={backHref} className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="size-3.5" />{backLabel}</Link>
    <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">{eyebrow}</p>
    <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">{title}</h1>
    <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
  </section>;
}
