"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Bot, Check, CircleCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AssistantConfiguration, AssistantHandoffTrigger, AssistantTone } from "../schema";

const steps = ["Assistant profile", "Knowledge sources", "Answer behavior", "Human handoff", "Review"];
const handoffOptions: AssistantHandoffTrigger[] = [
  "No trusted answer is available",
  "The customer asks for a person",
  "The request is about billing or refunds",
  "The customer is frustrated",
];
const storageKeyPrefix = "operra-ai-assistants:";

type AssistantForm = Omit<AssistantConfiguration, "id" | "createdAt">;

const initialForm: AssistantForm = {
  name: "",
  purpose: "",
  greeting: "",
  language: "English",
  tone: "Friendly",
  useKnowledgeBase: true,
  useWebsite: false,
  websiteUrl: "",
  instructions: "",
  responseLength: "Balanced",
  citeSources: true,
  fallbackMessage: "",
  handoffTriggers: ["No trusted answer is available", "The customer asks for a person"],
  handoffEmail: "",
};

export default function CreateAssistantWizard({ organizationSlug }: { organizationSlug: string }) {
  const [form, setForm] = useState<AssistantForm>(initialForm);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [savedAssistant, setSavedAssistant] = useState<AssistantConfiguration | null>(null);

  function update<K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function validateCurrentStep() {
    if (step === 0 && (!form.name.trim() || !form.purpose.trim() || !form.greeting.trim())) {
      return "Add a name, purpose, and opening greeting to continue.";
    }
    if (step === 1) {
      if (!form.useKnowledgeBase && !form.useWebsite) return "Choose at least one source for trusted answers.";
      if (form.useWebsite && !isValidHttpUrl(form.websiteUrl)) return "Enter a valid website URL beginning with http:// or https://.";
    }
    if (step === 2 && (!form.instructions.trim() || !form.fallbackMessage.trim())) {
      return "Add answer instructions and a fallback message to continue.";
    }
    if (step === 3 && form.handoffTriggers.length > 0 && !isValidEmail(form.handoffEmail)) {
      return "Enter a valid team email for handoffs, or turn off all handoff triggers.";
    }
    return "";
  }

  function goNext() {
    const validationError = validateCurrentStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function toggleTrigger(trigger: AssistantHandoffTrigger) {
    const selected = form.handoffTriggers.includes(trigger);
    update(
      "handoffTriggers",
      selected
        ? form.handoffTriggers.filter((item) => item !== trigger)
        : [...form.handoffTriggers, trigger],
    );
  }

  function createAssistant() {
    const assistant: AssistantConfiguration = {
      ...form,
      id: globalThis.crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    try {
      const key = `${storageKeyPrefix}${organizationSlug}`;
      const stored = window.localStorage.getItem(key);
      const assistants: unknown = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(assistants)) {
        throw new Error("Saved assistant data is not a list.");
      }
      window.localStorage.setItem(key, JSON.stringify([...assistants, assistant]));
      setSavedAssistant(assistant);
      setError("");
    } catch (storageError) {
      console.error("Could not save the assistant configuration.", storageError);
      setError("We couldn't save this assistant in this browser. Check your browser storage settings and try again.");
    }
  }

  if (savedAssistant) {
    return (
      <div className="mx-auto max-w-3xl">
        <section className="app-card p-6 text-center sm:p-10">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-700">
            <CircleCheck className="size-6" />
          </span>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.1em] text-emerald-700">Assistant saved</p>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-800">{savedAssistant.name} is ready</h1>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground">
            Your setup has been saved in this browser. Connect it to a live channel when your assistant service is available.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href={`/workspace/${organizationSlug}/ai-assistant`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Back to AI assistant
            </Link>
            <Button variant="outline" onClick={() => {
              setSavedAssistant(null);
              setForm(initialForm);
              setStep(0);
            }}>
              Create another
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        href={`/workspace/${organizationSlug}/ai-assistant`}
        className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to AI assistant
      </Link>
      <header className="mb-6">
        <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-primary">ASSISTANT SETUP</p>
        <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Create your AI assistant</h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          Answer a few questions to define how it helps customers. You can review and adjust the setup before saving.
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

      <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Assistant setup steps" className="app-card h-fit p-2">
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
          <div className="mt-2 rounded-lg bg-slate-50 p-3">
            <Sparkles className="size-4 text-primary" />
            <p className="mt-2 text-[10px] font-semibold text-slate-700">Keep answers grounded</p>
            <p className="mt-1 text-[9px] leading-relaxed text-muted-foreground">Choose sources your team trusts and define a clear fallback.</p>
          </div>
        </nav>

        <section className="app-card min-w-0 p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><Bot className="size-4.5" /></span>
            <div>
              <h2 className="text-sm font-semibold text-slate-800">{stepTitles[step]}</h2>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{stepDescriptions[step]}</p>
            </div>
          </div>
          <div className="space-y-5">{renderStep(step, form, update, toggleTrigger)}</div>
          {error && <p role="alert" className="mt-5 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-[10px] leading-relaxed text-destructive">{error}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <Button variant="outline" onClick={() => {
              setError("");
              setStep((current) => Math.max(current - 1, 0));
            }} disabled={step === 0}>
              <ArrowLeft />
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={goNext}>
                Continue
                <ArrowRight />
              </Button>
            ) : (
              <Button onClick={createAssistant}>
                <Check />
                Save assistant
              </Button>
            )}
          </div>
        </section>
      </div>
      <p className="mt-4 text-center text-[9px] text-muted-foreground">Setup is stored locally in this browser; no live AI connection is made yet.</p>
    </div>
  );
}

const stepTitles = [
  "Who is this assistant?",
  "What can it use to answer?",
  "How should it respond?",
  "When should your team step in?",
  "Review your setup",
];

const stepDescriptions = [
  "Give it a clear role and a welcoming first message.",
  "Choose the approved content it can rely on.",
  "Set response guidance and what to say when it is unsure.",
  "Define when and where to hand a conversation to a person.",
  "Confirm the details before saving this assistant.",
];

function renderStep(
  step: number,
  form: AssistantForm,
  update: <K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) => void,
  toggleTrigger: (trigger: AssistantHandoffTrigger) => void,
) {
  switch (step) {
    case 0:
      return <ProfileStep form={form} update={update} />;
    case 1:
      return <KnowledgeStep form={form} update={update} />;
    case 2:
      return <BehaviorStep form={form} update={update} />;
    case 3:
      return <HandoffStep form={form} update={update} toggleTrigger={toggleTrigger} />;
    default:
      return <ReviewStep form={form} />;
  }
}

function ProfileStep({ form, update }: { form: AssistantForm; update: <K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) => void }) {
  return <>
    <Field label="Assistant name" htmlFor="assistant-name" hint="This name is shown to customers.">
      <Input id="assistant-name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Nova" maxLength={60} />
    </Field>
    <Field label="What should it help with?" htmlFor="assistant-purpose" hint="Describe its main job in one or two sentences.">
      <textarea id="assistant-purpose" value={form.purpose} onChange={(event) => update("purpose", event.target.value)} placeholder="Help customers find answers about our product and account." maxLength={400} rows={3} className={textareaClass} />
    </Field>
    <Field label="Opening greeting" htmlFor="assistant-greeting" hint="What should it say when a conversation starts?">
      <textarea id="assistant-greeting" value={form.greeting} onChange={(event) => update("greeting", event.target.value)} placeholder="Hi! I'm Nova. What can I help you with today?" maxLength={240} rows={2} className={textareaClass} />
    </Field>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Primary language" htmlFor="assistant-language">
        <select id="assistant-language" value={form.language} onChange={(event) => update("language", event.target.value)} className={selectClass}>
          <option>English</option><option>Spanish</option><option>French</option><option>German</option><option>Japanese</option>
        </select>
      </Field>
      <Field label="Tone" htmlFor="assistant-tone">
        <select id="assistant-tone" value={form.tone} onChange={(event) => update("tone", event.target.value as AssistantTone)} className={selectClass}>
          <option>Friendly</option><option>Professional</option><option>Empathetic</option>
        </select>
      </Field>
    </div>
  </>;
}

function KnowledgeStep({ form, update }: { form: AssistantForm; update: <K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) => void }) {
  return <>
    <p className="text-[11px] leading-relaxed text-muted-foreground">Select the sources this assistant should refer to. It will be instructed not to invent information beyond them.</p>
    <CheckboxCard
      checked={form.useKnowledgeBase}
      onChange={(checked) => update("useKnowledgeBase", checked)}
      title="Workspace knowledge base"
      description="Use reviewed articles and answers from your team's knowledge base."
    />
    <CheckboxCard
      checked={form.useWebsite}
      onChange={(checked) => update("useWebsite", checked)}
      title="Public website"
      description="Include a public site as a source for product and company information."
    />
    {form.useWebsite && (
      <Field label="Website URL" htmlFor="assistant-website" hint="The site must be publicly accessible.">
        <Input id="assistant-website" type="url" value={form.websiteUrl} onChange={(event) => update("websiteUrl", event.target.value)} placeholder="https://example.com/help" />
      </Field>
    )}
  </>;
}

function BehaviorStep({ form, update }: { form: AssistantForm; update: <K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) => void }) {
  return <>
    <Field label="Answer instructions" htmlFor="assistant-instructions" hint="Tell the assistant how to answer, including any important boundaries.">
      <textarea id="assistant-instructions" value={form.instructions} onChange={(event) => update("instructions", event.target.value)} placeholder="Be clear and helpful. Use the approved sources, ask a follow-up question when needed, and never promise an outcome you cannot verify." maxLength={1200} rows={5} className={textareaClass} />
    </Field>
    <Field label="Answer length" htmlFor="assistant-length">
      <select id="assistant-length" value={form.responseLength} onChange={(event) => update("responseLength", event.target.value as AssistantForm["responseLength"])} className={selectClass}>
        <option>Concise</option><option>Balanced</option><option>Detailed</option>
      </select>
    </Field>
    <CheckboxCard
      checked={form.citeSources}
      onChange={(checked) => update("citeSources", checked)}
      title="Include source references"
      description="Show customers where the answer came from when a source is available."
    />
    <Field label="When it doesn't know" htmlFor="assistant-fallback" hint="This message is used if it cannot find a reliable answer.">
      <textarea id="assistant-fallback" value={form.fallbackMessage} onChange={(event) => update("fallbackMessage", event.target.value)} placeholder="I don't have a confirmed answer for that yet. I'll connect you with our team." maxLength={400} rows={3} className={textareaClass} />
    </Field>
  </>;
}

function HandoffStep({ form, update, toggleTrigger }: {
  form: AssistantForm;
  update: <K extends keyof AssistantForm>(key: K, value: AssistantForm[K]) => void;
  toggleTrigger: (trigger: AssistantHandoffTrigger) => void;
}) {
  return <>
    <p className="text-[11px] leading-relaxed text-muted-foreground">Choose situations where a teammate should take over. Leave all unchecked to keep this assistant informational only.</p>
    <div className="space-y-2">
      {handoffOptions.map((trigger) => (
        <CheckboxCard
          key={trigger}
          checked={form.handoffTriggers.includes(trigger)}
          onChange={() => toggleTrigger(trigger)}
          title={trigger}
        />
      ))}
    </div>
    {form.handoffTriggers.length > 0 && (
      <Field label="Team handoff email" htmlFor="assistant-handoff-email" hint="We'll show this address in the handoff setup. No email will be sent from this demo.">
        <Input id="assistant-handoff-email" type="email" value={form.handoffEmail} onChange={(event) => update("handoffEmail", event.target.value)} placeholder="support@example.com" />
      </Field>
    )}
  </>;
}

function ReviewStep({ form }: { form: AssistantForm }) {
  const sources = [
    form.useKnowledgeBase ? "Workspace knowledge base" : null,
    form.useWebsite ? form.websiteUrl : null,
  ].filter(Boolean);

  return <div className="space-y-3">
    <ReviewItem label="Assistant" value={form.name} detail={form.purpose} />
    <ReviewItem label="Welcome" value={form.greeting} detail={`${form.language} · ${form.tone} tone`} />
    <ReviewItem label="Answer sources" value={sources.join(", ")} detail="Answers should stay grounded in these sources." />
    <ReviewItem label="Response behavior" value={`${form.responseLength} answers${form.citeSources ? " · sources cited" : ""}`} detail={form.instructions} />
    <ReviewItem label="Fallback" value={form.fallbackMessage} />
    <ReviewItem
      label="Human handoff"
      value={form.handoffTriggers.length ? form.handoffTriggers.join(" · ") : "No handoff triggers"}
      detail={form.handoffTriggers.length ? `Contact: ${form.handoffEmail}` : undefined}
    />
    <div className="rounded-lg border border-primary/15 bg-primary/5 p-3 text-[10px] leading-relaxed text-slate-600">
      Saving stores this setup in the current browser only. It does not publish an assistant or connect it to a live channel.
    </div>
  </div>;
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return <div className="grid gap-1.5">
    <Label htmlFor={htmlFor} className="text-[10px] font-semibold text-slate-700">{label}</Label>
    {children}
    {hint && <p className="text-[9px] leading-relaxed text-muted-foreground">{hint}</p>}
  </div>;
}

function CheckboxCard({ checked, onChange, title, description }: { checked: boolean; onChange: (checked: boolean) => void; title: string; description?: string }) {
  return <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-slate-50">
    <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-0.5 size-3.5 accent-primary" />
    <span>
      <span className="block text-[10px] font-semibold text-slate-700">{title}</span>
      {description && <span className="mt-1 block text-[9px] leading-relaxed text-muted-foreground">{description}</span>}
    </span>
  </label>;
}

function ReviewItem({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="rounded-lg border p-3">
    <p className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
    <p className="mt-1 whitespace-pre-wrap text-[10px] font-medium leading-relaxed text-slate-800">{value || "Not set"}</p>
    {detail && <p className="mt-1 whitespace-pre-wrap text-[9px] leading-relaxed text-muted-foreground">{detail}</p>}
  </div>;
}

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const textareaClass = "min-h-20 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-xs shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";
const selectClass = "h-9 w-full rounded-md border border-input bg-background px-3 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";
