export type AssistantTone = "Friendly" | "Professional" | "Empathetic";

export type AssistantHandoffTrigger =
  | "No trusted answer is available"
  | "The customer asks for a person"
  | "The request is about billing or refunds"
  | "The customer is frustrated";

export type AssistantConfiguration = {
  id: string;
  name: string;
  purpose: string;
  greeting: string;
  language: string;
  tone: AssistantTone;
  useKnowledgeBase: boolean;
  useWebsite: boolean;
  websiteUrl: string;
  instructions: string;
  responseLength: "Concise" | "Balanced" | "Detailed";
  citeSources: boolean;
  fallbackMessage: string;
  handoffTriggers: AssistantHandoffTrigger[];
  handoffEmail: string;
  createdAt: string;
};