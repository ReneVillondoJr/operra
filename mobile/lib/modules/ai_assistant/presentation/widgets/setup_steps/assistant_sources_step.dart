import 'package:material_ui/material_ui.dart';

import '../../../domain/entities/assistant_configuration.dart';

class AssistantSourcesStep extends StatelessWidget {
  const AssistantSourcesStep({
    required this.draft,
    required this.onChanged,
    super.key,
  });

  final AssistantDraft draft;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Select trusted sources for customer answers. The assistant should not invent information beyond them.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 12),
        CheckboxListTile(
          contentPadding: EdgeInsets.zero,
          value: draft.useKnowledgeBase,
          onChanged: (value) {
            draft.useKnowledgeBase = value ?? false;
            onChanged();
          },
          title: const Text('Workspace knowledge base'),
          subtitle: const Text(
            "Use reviewed articles and answers from your team's knowledge base.",
          ),
          controlAffinity: ListTileControlAffinity.leading,
        ),
        CheckboxListTile(
          contentPadding: EdgeInsets.zero,
          value: draft.useWebsite,
          onChanged: (value) {
            draft.useWebsite = value ?? false;
            onChanged();
          },
          title: const Text('Public website'),
          subtitle: const Text(
            'Include a public site as a source for product and company information.',
          ),
          controlAffinity: ListTileControlAffinity.leading,
        ),
        if (draft.useWebsite) ...[
          const SizedBox(height: 8),
          TextFormField(
            initialValue: draft.websiteUrl,
            keyboardType: TextInputType.url,
            textInputAction: TextInputAction.done,
            decoration: const InputDecoration(
              labelText: 'Website URL',
              helperText: 'The site must be publicly accessible.',
              hintText: 'https://example.com/help',
            ),
            onChanged: (value) {
              draft.websiteUrl = value;
              onChanged();
            },
          ),
        ],
      ],
    );
  }
}
