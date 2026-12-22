import 'package:material_ui/material_ui.dart';

import '../../../domain/entities/assistant_configuration.dart';

class AssistantProfileStep extends StatelessWidget {
  const AssistantProfileStep({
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
          initialValue: draft.name,
          maxLength: 60,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(
            labelText: 'Assistant name',
            helperText: 'This name is shown to customers.',
          ),
          onChanged: (value) {
            draft.name = value;
            onChanged();
          },
        ),
        const SizedBox(height: 12),
        TextFormField(
          initialValue: draft.purpose,
          maxLength: 400,
          minLines: 2,
          maxLines: 4,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(
            labelText: 'What should it help with?',
            helperText: 'Describe its main job in one or two sentences.',
            alignLabelWithHint: true,
          ),
          onChanged: (value) {
            draft.purpose = value;
            onChanged();
          },
        ),
        const SizedBox(height: 12),
        TextFormField(
          initialValue: draft.greeting,
          maxLength: 240,
          minLines: 2,
          maxLines: 3,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(
            labelText: 'Opening greeting',
            helperText: 'What should it say when a conversation starts?',
            alignLabelWithHint: true,
          ),
          onChanged: (value) {
            draft.greeting = value;
            onChanged();
          },
        ),
        const SizedBox(height: 12),
        DropdownButtonFormField<String>(
          initialValue: draft.language,
          decoration: const InputDecoration(labelText: 'Primary language'),
          items: const [
            DropdownMenuItem(value: 'English', child: Text('English')),
            DropdownMenuItem(value: 'Spanish', child: Text('Spanish')),
            DropdownMenuItem(value: 'French', child: Text('French')),
            DropdownMenuItem(value: 'German', child: Text('German')),
            DropdownMenuItem(value: 'Japanese', child: Text('Japanese')),
          ],
          onChanged: (value) {
            if (value == null) return;
            draft.language = value;
            onChanged();
          },
        ),
        const SizedBox(height: 12),
        DropdownButtonFormField<AssistantTone>(
          initialValue: draft.tone,
          decoration: const InputDecoration(labelText: 'Tone'),
          items: AssistantTone.values
              .map(
                (tone) => DropdownMenuItem(
                  value: tone,
                  child: Text(tone.label),
                ),
              )
              .toList(),
          onChanged: (value) {
            if (value == null) return;
            draft.tone = value;
            onChanged();
          },
        ),
      ],
    );
  }
}
