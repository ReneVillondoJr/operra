enum AssistantTone { friendly, professional, empathetic }

enum AssistantStatus { active, draft }

enum AssistantResponseLength { concise, balanced, detailed }

enum AssistantHandoffTrigger {
  noTrustedAnswer,
  customerAsksForPerson,
  billingOrRefunds,
  customerFrustrated,
}

extension AssistantToneLabel on AssistantTone {
  String get label => switch (this) {
        AssistantTone.friendly => 'Friendly',
        AssistantTone.professional => 'Professional',
        AssistantTone.empathetic => 'Empathetic',
      };
}

extension AssistantStatusLabel on AssistantStatus {
  String get label => switch (this) {
        AssistantStatus.active => 'Active',
        AssistantStatus.draft => 'Draft',
      };
}

extension AssistantResponseLengthLabel on AssistantResponseLength {
  String get label => switch (this) {
        AssistantResponseLength.concise => 'Concise',
        AssistantResponseLength.balanced => 'Balanced',
        AssistantResponseLength.detailed => 'Detailed',
      };
}

extension AssistantHandoffTriggerLabel on AssistantHandoffTrigger {
  String get label => switch (this) {
        AssistantHandoffTrigger.noTrustedAnswer =>
          'No trusted answer is available',
        AssistantHandoffTrigger.customerAsksForPerson =>
          'The customer asks for a person',
        AssistantHandoffTrigger.billingOrRefunds =>
          'The request is about billing or refunds',
        AssistantHandoffTrigger.customerFrustrated =>
          'The customer is frustrated',
      };
}

class AssistantConfiguration {
  const AssistantConfiguration({
    required this.id,
    required this.name,
    required this.purpose,
    required this.status,
    required this.greeting,
    required this.language,
    required this.tone,
    required this.useKnowledgeBase,
    required this.useWebsite,
    required this.websiteUrl,
    required this.instructions,
    required this.responseLength,
    required this.citeSources,
    required this.fallbackMessage,
    required this.handoffTriggers,
    required this.handoffEmail,
    required this.createdAt,
  });

  final String id;
  final String name;
  final String purpose;
  final AssistantStatus status;
  final String greeting;
  final String language;
  final AssistantTone tone;
  final bool useKnowledgeBase;
  final bool useWebsite;
  final String websiteUrl;
  final String instructions;
  final AssistantResponseLength responseLength;
  final bool citeSources;
  final String fallbackMessage;
  final List<AssistantHandoffTrigger> handoffTriggers;
  final String handoffEmail;
  final DateTime createdAt;

  AssistantConfiguration withStatus(AssistantStatus nextStatus) {
    return AssistantConfiguration(
      id: id,
      name: name,
      purpose: purpose,
      status: nextStatus,
      greeting: greeting,
      language: language,
      tone: tone,
      useKnowledgeBase: useKnowledgeBase,
      useWebsite: useWebsite,
      websiteUrl: websiteUrl,
      instructions: instructions,
      responseLength: responseLength,
      citeSources: citeSources,
      fallbackMessage: fallbackMessage,
      handoffTriggers: handoffTriggers,
      handoffEmail: handoffEmail,
      createdAt: createdAt,
    );
  }

  Map<String, Object?> toJson() => {
        'id': id,
        'name': name,
        'purpose': purpose,
        'status': status.name,
        'greeting': greeting,
        'language': language,
        'tone': tone.name,
        'useKnowledgeBase': useKnowledgeBase,
        'useWebsite': useWebsite,
        'websiteUrl': websiteUrl,
        'instructions': instructions,
        'responseLength': responseLength.name,
        'citeSources': citeSources,
        'fallbackMessage': fallbackMessage,
        'handoffTriggers': handoffTriggers.map((item) => item.name).toList(),
        'handoffEmail': handoffEmail,
        'createdAt': createdAt.toIso8601String(),
      };

  factory AssistantConfiguration.fromJson(Map<String, dynamic> json) {
    final handoffTriggers = json['handoffTriggers'] as List<dynamic>;
    return AssistantConfiguration(
      id: json['id'] as String,
      name: json['name'] as String,
      purpose: json['purpose'] as String,
      status: AssistantStatus.values.byName(json['status'] as String),
      greeting: json['greeting'] as String,
      language: json['language'] as String,
      tone: AssistantTone.values.byName(json['tone'] as String),
      useKnowledgeBase: json['useKnowledgeBase'] as bool,
      useWebsite: json['useWebsite'] as bool,
      websiteUrl: json['websiteUrl'] as String,
      instructions: json['instructions'] as String,
      responseLength: AssistantResponseLength.values
          .byName(json['responseLength'] as String),
      citeSources: json['citeSources'] as bool,
      fallbackMessage: json['fallbackMessage'] as String,
      handoffTriggers: handoffTriggers
          .map(
            (item) => AssistantHandoffTrigger.values.byName(item as String),
          )
          .toList(),
      handoffEmail: json['handoffEmail'] as String,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }
}

class AssistantDraft {
  String name = '';
  String purpose = '';
  String greeting = '';
  String language = 'English';
  AssistantTone tone = AssistantTone.friendly;
  bool useKnowledgeBase = true;
  bool useWebsite = false;
  String websiteUrl = '';
  String instructions = '';
  AssistantResponseLength responseLength = AssistantResponseLength.balanced;
  bool citeSources = true;
  String fallbackMessage = '';
  List<AssistantHandoffTrigger> handoffTriggers = [
    AssistantHandoffTrigger.noTrustedAnswer,
    AssistantHandoffTrigger.customerAsksForPerson,
  ];
  String handoffEmail = '';

  AssistantConfiguration toConfiguration() {
    final now = DateTime.now().toUtc();
    return AssistantConfiguration(
      id: 'assistant-${now.microsecondsSinceEpoch}',
      name: name.trim(),
      purpose: purpose.trim(),
      status: AssistantStatus.active,
      greeting: greeting.trim(),
      language: language,
      tone: tone,
      useKnowledgeBase: useKnowledgeBase,
      useWebsite: useWebsite,
      websiteUrl: websiteUrl.trim(),
      instructions: instructions.trim(),
      responseLength: responseLength,
      citeSources: citeSources,
      fallbackMessage: fallbackMessage.trim(),
      handoffTriggers: List.unmodifiable(handoffTriggers),
      handoffEmail: handoffEmail.trim(),
      createdAt: now,
    );
  }
}
