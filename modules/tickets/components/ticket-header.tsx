import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TicketHeader({ onCreate }: { onCreate: () => void }) {
  return (
    <section className="mb-6 flex items-end justify-between gap-3">
      <div>
        <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">CUSTOMER SUPPORT</p>
        <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Tickets</h1>
        <p className="mt-1.5 text-xs text-muted-foreground">Track requests through clear ownership, priority, and resolution steps.</p>
      </div>
      <Button type="button" onClick={onCreate} className="shrink-0 bg-primary text-xs"><Plus />Create ticket</Button>
    </section>
  );
}
