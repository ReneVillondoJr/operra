import 'package:material_ui/material_ui.dart';

import '../../../domain/entities/assistant_configuration.dart';

class AssistantReviewStep extends StatelessWidget {
  const AssistantReviewStep({required this.draft, super.key});

  final AssistantDraft draft;

  @override
  Widget build(BuildContext context) {
    final sources = [
      if (draft.useKnowledgeBase) 'Workspace knowledge base',
      if (draft.useWebsite) draft.websiteUrl,
    ];
    final handoff = draft.handoffTriggers
        .map((trigger) => trigger.label)
        .join(' · ');

    return Column(
      children: [
        _ReviewItem(
          label: 'Assistant',
          value: draft.name,
          detail: draft.purpose,
        ),
        _ReviewItem(
          label: 'Welcome',
          value: draft.greeting,
          detail: '${draft.language} · ${draft.tone.label} tone',
        ),
        _ReviewItem(
          label: 'Answer sources',
          value: sources.join(', '),
          detail: 'Answers should stay grounded in these sources.',
        ),
        _ReviewItem(
          label: 'Response behavior',
          value:
              '${draft.responseLength.label} answers${draft.citeSources ? ' · sources cited' : ''}',
          detail: draft.instructions,
        ),
        _ReviewItem(label: 'Fallback', value: draft.fallbackMessage),
        _ReviewItem(
          label: 'Human handoff',
          value: handoff.isEmpty ? 'No handoff triggers' : handoff,
          detail: handoff.isEmpty ? null : 'Contact: ${draft.handoffEmail}',
        ),
        const SizedBox(height: 8),
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Theme.of(context).colorScheme.surfaceContainerHighest,
            borderRadius: BorderRadius.circular(12),
          ),
          child: const Text(
            'Saving stores this setup on this device. It does not publish an assistant or connect it to a live channel.',
          ),
        ),
      ],
    );
  }
}

class _ReviewItem extends StatelessWidget {
  const _ReviewItem({
    required this.label,
    required this.value,
    this.detail,
  });

  final String label;
  final String value;
  final String? detail;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label.toUpperCase(),
            style: Theme.of(context).textTheme.labelSmall,
          ),
          const SizedBox(height: 4),
          Text(value.isEmpty ? 'Not set' : value),
          if (detail != null && detail!.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(
              detail!,
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ],
        ],
      ),
    );
  }
}
