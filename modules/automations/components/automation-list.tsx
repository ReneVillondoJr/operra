"use client";

import { Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Automation } from "../schema";

export default function AutomationList({
  automations,
  onToggle,
}: {
  automations: Automation[];
  onToggle: (id: string) => void;
}) {
  return (
    <Card className="mt-5">
      <CardContent className="p-0">
        <div className="divide-y">
          {automations.map((automation) => (
            <article key={automation.id} className="flex items-center gap-4 px-5 py-4">
              <span className={`size-2 shrink-0 rounded-full ${automation.status === "Active" ? "bg-emerald-500" : "bg-slate-300"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-semibold text-slate-800">{automation.name}</h3>
                  <Badge variant="outline" className={automation.status === "Active" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-100 text-slate-600"}>
                    {automation.status}
                  </Badge>
                </div>
                <p className="mt-1 truncate text-[10px] text-muted-foreground">
                  {automation.trigger} / {automation.conditionValue} / {automation.action}: {automation.actionValue}
                </p>
              </div>
              <span className="hidden text-[10px] text-muted-foreground sm:block">{automation.runs} runs</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={automation.status === "Active" ? `Pause ${automation.name}` : `Activate ${automation.name}`}
                onClick={() => onToggle(automation.id)}
              >
                {automation.status === "Active" ? <Pause /> : <Play />}
              </Button>
            </article>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
