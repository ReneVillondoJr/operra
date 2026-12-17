import type { AssistantConfiguration } from "../schema";

export const initialAssistants: AssistantConfiguration[] = [
  {
    id: "assistant-customer-care",
    name: "Nova",
    purpose: "Help customers find accurate answers about products, accounts, and support policies.",
    status: "Active",
    greeting: "Hi! I'm Nova. What can I help you with today?",
    language: "English",
    tone: "Friendly",
    useKnowledgeBase: true,
    useWebsite: true,
    websiteUrl: "https://example.com/help",
    instructions: "Be clear and helpful. Use approved sources and ask a focused follow-up when needed.",
    responseLength: "Balanced",
    citeSources: true,
    fallbackMessage: "I don't have a confirmed answer for that yet. I'll connect you with our team.",
    handoffTriggers: ["No trusted answer is available", "The customer asks for a person"],
    handoffEmail: "support@example.com",
    createdAt: "2026-12-08T09:30:00.000Z",
  },
];
