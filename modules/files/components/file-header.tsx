import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FileHeader({ onUpload }: { onUpload: () => void }) {
  return (
    <section className="mb-6 flex items-end justify-between gap-3">
      <div>
        <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">TEAM TOOLS</p>
        <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Files</h1>
        <p className="mt-1.5 text-xs text-muted-foreground">Keep shared support documents and customer attachments organized.</p>
      </div>
      <Button type="button" onClick={onUpload} className="shrink-0 bg-primary text-xs"><Upload />Upload file</Button>
    </section>
  );
}
