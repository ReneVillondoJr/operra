import '../domain/entities/assistant_configuration.dart';

final initialAssistants = <AssistantConfiguration>[
  AssistantConfiguration(
    id: 'assistant-customer-care',
    name: 'Nova',
    purpose:
        'Help customers find accurate answers about products, accounts, and support policies.',
    status: AssistantStatus.active,
    greeting: "Hi! I'm Nova. What can I help you with today?",
    language: 'English',
    tone: AssistantTone.friendly,
    useKnowledgeBase: true,
    useWebsite: true,
    websiteUrl: 'https://example.com/help',
    instructions:
        'Be clear and helpful. Use approved sources and ask a focused follow-up when needed.',
    responseLength: AssistantResponseLength.balanced,
    citeSources: true,
    fallbackMessage:
        "I don't have a confirmed answer for that yet. I'll connect you with our team.",
    handoffTriggers: const [
      AssistantHandoffTrigger.noTrustedAnswer,
      AssistantHandoffTrigger.customerAsksForPerson,
    ],
    handoffEmail: 'support@example.com',
    createdAt: DateTime.utc(2026, 12, 8, 9, 30),
  ),
];
