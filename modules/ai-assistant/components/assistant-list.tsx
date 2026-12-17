"use client";

import { CirclePause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { AssistantConfiguration } from "../schema";

export default function AssistantList({
  assistants,
  onToggle,
}: {
  assistants: AssistantConfiguration[];
  onToggle: (id: string) => void;
}) {
  return (
    <Card className="mt-5">
      <CardContent className="p-0">
        <div className="divide-y">
          {assistants.map((assistant) => (
            <article key={assistant.id} className="flex items-center gap-4 px-5 py-4">
              <span className={`size-2 shrink-0 rounded-full ${assistant.status === "Active" ? "bg-emerald-500" : "bg-slate-300"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-semibold text-slate-800">{assistant.name}</h3>
                  <Badge variant="outline" className={assistant.status === "Active" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-100 text-slate-600"}>
                    {assistant.status}
                  </Badge>
                </div>
                <p className="mt-1 truncate text-[10px] text-muted-foreground">
                  {assistant.tone} tone / {assistant.language} / {assistant.responseLength} answers
                </p>
              </div>
              <span className="hidden max-w-48 truncate text-[10px] text-muted-foreground sm:block">{assistant.purpose}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={assistant.status === "Active" ? `Set ${assistant.name} to draft` : `Activate ${assistant.name}`}
                onClick={() => onToggle(assistant.id)}
              >
                {assistant.status === "Active" ? <CirclePause /> : <Play />}
              </Button>
            </article>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
