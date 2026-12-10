"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, CircleCheck, GitBranch, ListFilter, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAutomations } from "../hooks/use-automations";
import type { Automation, AutomationAction, AutomationCondition, AutomationTrigger } from "../schema";

const steps = ["Automation details", "Trigger and conditions", "Action and review"];

const triggerOptions: AutomationTrigger[] = [
  "Conversation created",
  "Conversation assigned",
  "Ticket status changed",
  "Customer reply received",
];

const conditionOptions: AutomationCondition[] = ["All conditions", "Any condition"];

const actionOptions: AutomationAction[] = [
  "Assign to team",
  "Set priority",
  "Add internal note",
  "Send an automated reply",
];

export default function CreateAutomationWizard({ organizationSlug }: { organizationSlug: string }) {
  const { saveAutomation } = useAutomations(organizationSlug);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<Automation | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [trigger, setTrigger] = useState<AutomationTrigger>("Conversation created");
  const [condition, setCondition] = useState<AutomationCondition>("All conditions");
  const [conditionValue, setConditionValue] = useState("Customer priority is High");
  const [action, setAction] = useState<AutomationAction>("Assign to team");
  const [actionValue, setActionValue] = useState("Customer success");

  function validate() {
    if (step === 0 && (!name.trim() || !description.trim())) {
      return "Add a name and description for this automation.";
    }
    if (step === 1 && !conditionValue.trim()) {
      return "Describe the condition that should trigger this automation.";
    }
    if (step === 2 && !actionValue.trim()) {
      return "Add the value or target for this action.";
    }
    return "";
  }

  function continueSetup() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const automation: Automation = {
      id: globalThis.crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      trigger,
      condition,
      conditionValue: conditionValue.trim(),
      action,
      actionValue: actionValue.trim(),
      status: "Active",
      runs: 0,
      createdAt: new Date().toISOString(),
    };

    try {
      saveAutomation(automation);
      setSaved(automation);
      setError("");
    } catch {
      setError("We couldn't save this automation in this browser. Check your browser storage settings and try again.");
    }
  }

  if (saved) {
    return (
      <div className="mx-auto max-w-3xl">
        <section className="app-card p-6 text-center sm:p-10">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-700">
            <CircleCheck className="size-6" />
          </span>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.1em] text-emerald-700">Automation active</p>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-800">{saved.name} is ready</h1>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground">
            The automation is saved in this browser. Connect it to live workspace events when the automation service is available.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href={`/workspace/${organizationSlug}/automations`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground"
            >
              Back to automations
            </Link>
            <Button variant="outline" onClick={() => window.location.reload()}>Create another</Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        href={`/workspace/${organizationSlug}/automations`}
        className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to automations
      </Link>
      <header className="mb-6">
        <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-primary">AUTOMATION SETUP</p>
        <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Create automation</h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          Define when this rule runs and the action it should take.
        </p>
      </header>

      <div className="mb-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-semibold text-slate-700">Step {step + 1} of {steps.length}</p>
          <p className="text-[10px] text-muted-foreground">{steps[step]}</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
      </div>

      <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Automation setup steps" className="app-card h-fit p-2">
          {steps.map((label, index) => (
            <div
              key={label}
              aria-current={index === step ? "step" : undefined}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[10px] ${
                index === step ? "bg-primary/8 font-semibold text-primary" : index < step ? "text-slate-700" : "text-muted-foreground"
              }`}
            >
              <span className={`grid size-5 shrink-0 place-items-center rounded-full border text-[9px] ${
                index < step ? "border-primary bg-primary text-white" : index === step ? "border-primary text-primary" : "border-slate-200"
              }`}>
                {index < step ? <Check className="size-3" /> : index + 1}
              </span>
              {label}
            </div>
          ))}
        </nav>

        <section className="app-card min-w-0 p-5 sm:p-7">
          {step === 0 && (
            <FlowFields title="Automation details" description="Give your team a clear name and purpose." icon={<GitBranch />}>
              <Field label="Automation name" htmlFor="automation-name">
                <Input id="automation-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Route urgent conversations" />
              </Field>
              <Field label="Description" htmlFor="automation-description">
                <textarea
                  id="automation-description"
                  required
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="What should this automation help the team do?"
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-xs shadow-xs outline-none focus-visible:border-ring"
                />
              </Field>
            </FlowFields>
          )}

          {step === 1 && (
            <FlowFields title="Trigger and conditions" description="Choose the event and the rules it must match." icon={<ListFilter />}>
              <Field label="When this happens" htmlFor="automation-trigger">
                <select id="automation-trigger" value={trigger} onChange={(event) => setTrigger(event.target.value as AutomationTrigger)} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-xs">
                  {triggerOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>
              <Field label="Match" htmlFor="automation-condition">
                <select id="automation-condition" value={condition} onChange={(event) => setCondition(event.target.value as AutomationCondition)} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-xs">
                  {conditionOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>
              <Field label="Condition" htmlFor="automation-condition-value">
                <Input id="automation-condition-value" required value={conditionValue} onChange={(event) => setConditionValue(event.target.value)} placeholder="e.g. Customer priority is High" />
              </Field>
            </FlowFields>
          )}

          {step === 2 && (
            <FlowFields title="Action and review" description="Choose the outcome and confirm the complete flow." icon={<Zap />}>
              <Field label="Then" htmlFor="automation-action">
                <select id="automation-action" value={action} onChange={(event) => setAction(event.target.value as AutomationAction)} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-xs">
                  {actionOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>
              <Field label="Action value" htmlFor="automation-action-value">
                <Input id="automation-action-value" required value={actionValue} onChange={(event) => setActionValue(event.target.value)} placeholder="e.g. Customer success" />
              </Field>
              <div className="rounded-lg border border-dashed bg-slate-50 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[.1em] text-muted-foreground">Flow preview</p>
                <p className="mt-2 text-xs font-medium text-slate-800">
                  When <span className="text-primary">{trigger}</span>, match <span className="text-primary">{condition.toLowerCase()}</span>: {conditionValue}.
                </p>
                <p className="mt-2 text-xs text-slate-700">Then <span className="font-medium text-primary">{action}</span>: {actionValue}</p>
              </div>
            </FlowFields>
          )}

          {error && <p role="alert" className="mt-5 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-[10px] text-destructive">{error}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <Button type="button" variant="outline" onClick={() => {
              setError("");
              setStep((current) => Math.max(current - 1, 0));
            }} disabled={step === 0}>
              <ArrowLeft />
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={continueSetup}>
                Continue
                <ArrowRight />
              </Button>
            ) : (
              <Button type="submit">
                <Check />
                Activate automation
              </Button>
            )}
          </div>
        </section>
      </form>
    </div>
  );
}

function FlowFields({ title, description, icon, children }: {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary [&_svg]:size-4.5">{icon}</span>
        <div>
          <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
