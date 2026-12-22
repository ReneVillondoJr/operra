import 'package:material_ui/material_ui.dart';

import '../../../domain/entities/assistant_configuration.dart';

class AssistantBehaviorStep extends StatelessWidget {
  const AssistantBehaviorStep({
    required this.draft,
    required this.onChanged,
    super.key,
  });

  final AssistantDraft draft;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        TextFormField(
          initialValue: draft.instructions,
          maxLength: 1200,
          minLines: 3,
          maxLines: 6,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(
            labelText: 'Answer instructions',
            helperText:
                'Set how it should answer, including important boundaries.',
            alignLabelWithHint: true,
          ),
          onChanged: (value) {
            draft.instructions = value;
            onChanged();
          },
        ),
        const SizedBox(height: 12),
        DropdownButtonFormField<AssistantResponseLength>(
          initialValue: draft.responseLength,
          decoration: const InputDecoration(labelText: 'Answer length'),
          items: AssistantResponseLength.values
              .map(
                (length) => DropdownMenuItem(
                  value: length,
                  child: Text(length.label),
                ),
              )
              .toList(),
          onChanged: (value) {
            if (value == null) return;
            draft.responseLength = value;
            onChanged();
          },
        ),
        const SizedBox(height: 8),
        CheckboxListTile(
          contentPadding: EdgeInsets.zero,
          value: draft.citeSources,
          onChanged: (value) {
            draft.citeSources = value ?? false;
            onChanged();
          },
          title: const Text('Include source references'),
          subtitle: const Text(
            'Show customers where an answer came from when a source is available.',
          ),
          controlAffinity: ListTileControlAffinity.leading,
        ),
        const SizedBox(height: 8),
        TextFormField(
          initialValue: draft.fallbackMessage,
          maxLength: 400,
          minLines: 2,
          maxLines: 4,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(
            labelText: "When it doesn't know",
            helperText:
                'This message is used if it cannot find a reliable answer.',
            alignLabelWithHint: true,
          ),
          onChanged: (value) {
            draft.fallbackMessage = value;
            onChanged();
          },
        ),
      ],
    );
  }
}
